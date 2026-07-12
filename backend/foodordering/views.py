from django.shortcuts import render
from rest_framework.decorators import api_view, parser_classes
from django.contrib.auth import authenticate
from rest_framework.response import Response
from rest_framework import status
from .models import Category, Food
from .serializers import CategorySerializer, FoodSerializer

@api_view(['POST'])
def admin_login_api(request):
    username = request.data.get('username')
    password = request.data.get('password')

    user = authenticate(username=username, password=password)

    if user is not None and user.is_staff:
        return Response({
            'message':'Login Successful',
            'username':username,
        })
    return Response(
        {
            'error':'Invalid Credentials'
        },status=status.HTTP_401_UNAUTHORIZED
    )

@api_view(['POST'])
def add_category(request):
    category_name = request.data.get('category_name')

    Category.objects.create(category_name=category_name)
    return Response(
        {
            'message':'Category added Successfully'
        },status=status.HTTP_201_CREATED
    )

@api_view(['GET'])
def list_category(request):
    categories = Category.objects.all()
    serializer = CategorySerializer(categories, many=True)

    return Response(serializer.data)

from rest_framework.parsers import MultiPartParser, FormParser

@api_view(['POST'])
@parser_classes([MultiPartParser, FormParser])
def add_food_item(request):
    serializer = FoodSerializer(data=request.data)
    if serializer.is_valid():
        serializer.save()
        return Response(
            {
                'message':'FoodItem added Successfully'
            },status=status.HTTP_201_CREATED
         )
    return Response(
            {
                'message':'Failed to add Food Item'
            },status=status.HTTP_400_BAD_REQUEST
         )

@api_view(['GET'])
def list_foods(request):
    foods = Food.objects.all()
    serializer = FoodSerializer(foods, many=True)
    
    return Response(serializer.data)

@api_view(['GET'])
def food_search(request):
    query = request.GET.get('q', '')
    food = Food.objects.filter(item_name__icontains=query)
    serializer = FoodSerializer(food, many=True)
    return Response(serializer.data)