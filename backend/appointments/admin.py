from django.contrib import admin
from .models import Service, Provider, TimeSlot, Appointment

admin.site.register(Service)
admin.site.register(Provider)
admin.site.register(TimeSlot)
admin.site.register(Appointment)