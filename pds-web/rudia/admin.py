from django.contrib import admin
from django.apps import apps
from .models import *

app = apps.get_app_config("rudia")

for modelo in app.get_models():
    admin.site.register(modelo)
