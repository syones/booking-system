from django.urls import path
from rest_framework.routers import DefaultRouter
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView
from .views import ServiceViewSet, ProviderViewSet, TimeSlotViewSet, AppointmentViewSet, RegisterView, MeView

router = DefaultRouter()
router.register('services', ServiceViewSet)
router.register('providers', ProviderViewSet)
router.register('timeslots', TimeSlotViewSet, basename='timeslot')
router.register('appointments', AppointmentViewSet)

urlpatterns = [
    path('register/', RegisterView.as_view(), name='register'),
    path('login/', TokenObtainPairView.as_view(), name='login'),
    path('token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    path('me/', MeView.as_view(), name='me'),
] + router.urls