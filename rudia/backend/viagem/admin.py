from django.contrib import admin

from .models import DiaRoteiro, Roteiro, Viagem

# Register your models here.
admin.site.register(Roteiro)
admin.site.register(Viagem)
admin.site.register(DiaRoteiro)
