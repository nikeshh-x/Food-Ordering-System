from django.contrib import admin
from .models import Food, Category, User

admin.site.register(Food)
admin.site.register(Category)
admin.site.register(User)