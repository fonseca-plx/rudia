from django.contrib import admin
from django.apps import apps

rudia_models = apps.get_app_config('rudia').get_models()

for model in rudia_models:
    admin.site.register(model)