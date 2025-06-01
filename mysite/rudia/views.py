from django.shortcuts import render

def index(request):
    return render(request, 'rudia/index.html')

def login(request):
    return render(request, 'rudia/login.html')