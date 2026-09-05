from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status, permissions
from rest_framework_simplejwt.tokens import RefreshToken
from .serializers import RegisterSerializer, UserSerializer
from rest_framework import viewsets
from rest_framework.decorators import action
from .models import Service, Provider, TimeSlot, Appointment
from .serializers import ServiceSerializer, ProviderSerializer, TimeSlotSerializer, AppointmentSerializer

class ServiceViewSet(viewsets.ModelViewSet):
    queryset = Service.objects.filter(is_active=True)
    serializer_class = ServiceSerializer

class ProviderViewSet(viewsets.ModelViewSet):
    queryset = Provider.objects.all()
    serializer_class = ProviderSerializer

    def get_permissions(self):
        if self.action in ['create', 'update', 'partial_update', 'destroy']:
            return [permissions.IsAuthenticated()]
        return [permissions.AllowAny()]

    def perform_create(self, serializer):
        serializer.save(owner=self.request.user)

    def get_queryset(self):
        if self.action == 'my_provider':
            return Provider.objects.filter(owner=self.request.user)
        return Provider.objects.all()

    @action(detail=False, methods=['get'])
    def my_provider(self, request):
        try:
            provider = Provider.objects.get(owner=request.user)
            serializer = self.get_serializer(provider)
            return Response(serializer.data)
        except Provider.DoesNotExist:
            return Response(None)

class TimeSlotViewSet(viewsets.ModelViewSet):
    serializer_class = TimeSlotSerializer

    def get_permissions(self):
        if self.action in ['create', 'update', 'partial_update', 'destroy']:
            return [permissions.IsAuthenticated()]
        return [permissions.AllowAny()]

    def get_queryset(self):
        if self.action == 'list' and self.request.query_params.get('mine') == 'true':
            return TimeSlot.objects.filter(provider__owner=self.request.user)
        return TimeSlot.objects.filter(is_booked=False)

    def perform_create(self, serializer):
        provider = Provider.objects.get(owner=self.request.user)
        serializer.save(provider=provider)

class AppointmentViewSet(viewsets.ModelViewSet):
    queryset = Appointment.objects.all()
    serializer_class = AppointmentSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        user = self.request.user
        if hasattr(user, 'profile') and user.profile.role == 'business_owner':
            return Appointment.objects.filter(time_slot__provider__owner=user)
        return Appointment.objects.filter(customer=user)

    def perform_create(self, serializer):
        user = self.request.user
        appointment = serializer.save(
            customer=user,
            customer_name=user.username,
            customer_email=user.email,
            customer_phone=getattr(user.profile, 'phone', ''),
        )
        appointment.time_slot.is_booked = True
        appointment.time_slot.save()

    def perform_update(self, serializer):
        appointment = serializer.save()
        if appointment.status == 'cancelled':
            appointment.time_slot.is_booked = False
            appointment.time_slot.save()
        else:
            appointment.time_slot.is_booked = True
            appointment.time_slot.save()

class RegisterView(APIView):
    permission_classes = [permissions.AllowAny]

    def post(self, request):
        serializer = RegisterSerializer(data=request.data)
        if serializer.is_valid():
            user = serializer.save()
            refresh = RefreshToken.for_user(user)
            return Response({
                'user': UserSerializer(user).data,
                'access': str(refresh.access_token),
                'refresh': str(refresh),
            }, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class MeView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        return Response(UserSerializer(request.user).data)