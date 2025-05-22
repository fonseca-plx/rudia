from django.shortcuts import render

def index(request):
    return render(request, 'rudia/index.html', {"pagina_index": True})

def login(request):
    return render(request, 'rudia/login.html', {"pagina_index": False})