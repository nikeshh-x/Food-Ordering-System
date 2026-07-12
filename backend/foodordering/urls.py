from django.urls import path
from .import views
urlpatterns = [
    path('admin-login/', views.admin_login_api),
    path('add-category/', views.add_category),
    path('categories/', views.list_category),
    path('add-food-item/', views.add_food_item),
    path('foods/', views.list_foods),
    path('food_search/', views.food_search),
]
