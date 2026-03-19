import requests
from django.conf import settings

PAYMOB_API_KEY = "YOUR_API_KEY"

def get_auth_token():
    url = "https://accept.paymob.com/api/auth/tokens"
    data = {
        "api_key": settings.PAYMOB_API_KEY
    }
    res = requests.post(url, json=data)
    return res.json().get("token")


def create_order(token, amount):
    url = "https://accept.paymob.com/api/ecommerce/orders"
    data = {
        "auth_token": token,
        "delivery_needed": "false",
        "amount_cents": amount * 100,
        "currency": "EGP",
        "items": []
    }
    res = requests.post(url, json=data)
    return res.json()


def get_payment_key(token, order_id, amount, integration_id):

    url = "https://accept.paymob.com/api/acceptance/payment_keys"

    data = {
        "auth_token": token,
        "amount_cents": amount * 100,
        "expiration": 3600,
        "order_id": order_id,
        "currency": "EGP",
        "integration_id": integration_id,
        "billing_data": {
            "first_name": "User",
            "last_name": "Test",
            "email": "test@test.com",
            "phone_number": "01000000000",
            "country": "EG",
            "city": "Cairo",
            "street": "NA",
            "building": "NA",
            "floor": "NA",
            "apartment": "NA"
        }
    }

    res = requests.post(url, json=data)
    return res.json().get("token")