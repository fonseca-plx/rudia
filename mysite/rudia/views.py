from django.shortcuts import render, redirect
from django.contrib.auth.views import LoginView
from django.contrib.auth.forms import AuthenticationForm
from django.urls import reverse_lazy
from django.http import JsonResponse
from django.contrib.auth import login
from .forms import RudiaAuthenticationForm



def index(request):
    return render(request, 'rudia/index.html', {'form': AuthenticationForm()})

def cadastroRudieiro(request):
    return render(request, 'rudia/cadastroRudieiro.html', {'form': AuthenticationForm()})

def cadastroParceiro(request):
    return render(request, 'rudia/cadastro_parceiro.html', {'form': AuthenticationForm()})

def cadastroEmpresa(request):
    return render(request, 'rudia/cadastro_empresa.html', {'form': AuthenticationForm()})



class RudiLoginView(LoginView):
    template_name = 'rudia/registration/login.html'
    form_class = RudiaAuthenticationForm

    def form_valid(self, form):
        login(self.request, form.get_user())
        
        success_url = str(self.get_success_url())
        print(f"DEBUG: success_url gerada: {success_url}")
        response_data = {'success': True, 'redirect_url': success_url}
        print(f"DEBUG: Dados da resposta JSON (sucesso): {response_data}")

        if self.request.headers.get('x-requested-with') == 'XMLHttpRequest':
            return JsonResponse(response_data)
        
        return super().form_valid(form)

    def form_invalid(self, form):     
        json_errors = {}
        for field, errors in form.errors.items():
            if field == '__all__':
                json_errors['non_field_errors'] = [str(error) for error in errors]
            else:
                json_errors[field] = [str(error) for error in errors]
        
        print(f"DEBUG: Dados da resposta JSON (erro): {json_errors}")
        
        if self.request.headers.get('x-requested-with') == 'XMLHttpRequest':
            return JsonResponse({'success': False, 'errors': json_errors})
        
        return super().form_invalid(form)

    def get_success_url(self):
        return reverse_lazy('index')
