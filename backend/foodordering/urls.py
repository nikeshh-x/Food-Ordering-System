from django.urls import path
from .import views
urlpatterns = [
    path('admin-login/', views.admin_login_api),
    path('add-category/', views.add_category),
    path('categories/', views.list_category),
]
