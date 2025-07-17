# rudia/forms.py
from django import forms
from django.contrib.auth.forms import AuthenticationForm

class RudiaAuthenticationForm(AuthenticationForm):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        print("DEBUG: RudiaAuthenticationForm instanciada.")