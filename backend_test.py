#!/usr/bin/env python3
"""
Backend API Testing Script for Wilson Dsouza Portfolio Website
Tests all backend endpoints to verify functionality.
"""

import os
import requests
import json
import sys
from datetime import datetime
from typing import Dict, Any

# Backend URL can be overridden via environment variable
BACKEND_URL = os.environ.get(
    "BACKEND_URL", "https://dotnet-dev-wilson.preview.emergentagent.com"
).rstrip("/")
ADMIN_TOKEN = os.environ.get("ADMIN_TOKEN", "").strip()

def log_test(test_name: str, success: bool, details: str = ""):
    """Log test results with timestamp"""
    timestamp = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    status = "✅ PASS" if success else "❌ FAIL"
    print(f"[{timestamp}] {status} - {test_name}")
    if details:
        print(f"    Details: {details}")

def test_health_check() -> bool:
    """Test GET /api/ endpoint"""
    try:
        response = requests.get(f"{BACKEND_URL}/api/", timeout=10)
        
        if response.status_code == 200:
            data = response.json()
            if data.get("message") == "Hello World":
                log_test("Health Check", True, f"Response: {data}")
                return True
            else:
                log_test("Health Check", False, f"Unexpected response: {data}")
                return False
        else:
            log_test("Health Check", False, f"Status {response.status_code}: {response.text}")
            return False
            
    except Exception as e:
        log_test("Health Check", False, f"Connection error: {str(e)}")
        return False

def test_contact_post_valid() -> tuple[bool, Dict[str, Any]]:
    """Test POST /api/contact with valid data"""
    test_data = {
        "name": "Wilson Test User",
        "message": "Hello Wilson, this is a test message for your portfolio contact form. Testing backend API functionality."
    }
    
    try:
        response = requests.post(
            f"{BACKEND_URL}/api/contact",
            json=test_data,
            headers={"Content-Type": "application/json"},
            timeout=15
        )
        
        if response.status_code == 201:
            data = response.json()
            
            # Verify response structure
            required_fields = ["id", "name", "message", "created_at"]
            missing_fields = [field for field in required_fields if field not in data]
            
            if missing_fields:
                log_test("POST Contact Valid", False, f"Missing fields: {missing_fields}")
                return False, {}
            
            # Verify data matches
            if (data["name"] == test_data["name"] and 
                data["message"] == test_data["message"]):
                log_test("POST Contact Valid", True, f"Contact created with ID: {data['id']}")
                return True, data
            else:
                log_test("POST Contact Valid", False, "Response data doesn't match input")
                return False, {}
        else:
            log_test("POST Contact Valid", False, f"Status {response.status_code}: {response.text}")
            return False, {}
            
    except Exception as e:
        log_test("POST Contact Valid", False, f"Request error: {str(e)}")
        return False, {}

def test_contact_post_invalid() -> bool:
    """Test POST /api/contact with invalid data"""
    test_cases = [
        {"data": {}, "description": "Empty object"},
        {"data": {"name": "Test"}, "description": "Missing message"},
        {"data": {"message": "test"}, "description": "Missing name"},
        {"data": {"name": "   ", "message": "Long enough message"}, "description": "Whitespace name"},
        {"data": {"name": "Test", "message": "short"}, "description": "Too short message"},
        {"data": {"name": "Test", "message": "x" * 2001}, "description": "Too long message"},
        {
            "data": {"name": "Test", "message": "Long enough message", "extra": "nope"},
            "description": "Unexpected field",
        },
    ]
    
    all_passed = True
    
    for test_case in test_cases:
        try:
            response = requests.post(
                f"{BACKEND_URL}/api/contact",
                json=test_case["data"],
                headers={"Content-Type": "application/json"},
                timeout=10
            )
            
            if response.status_code == 422:
                log_test(f"POST Contact Invalid - {test_case['description']}", True, "Validation error returned as expected")
            else:
                log_test(f"POST Contact Invalid - {test_case['description']}", False, 
                        f"Expected 422 but got {response.status_code}")
                all_passed = False
                
        except Exception as e:
            log_test(f"POST Contact Invalid - {test_case['description']}", False, f"Request error: {str(e)}")
            all_passed = False
    
    return all_passed

def test_contact_get(expected_contact: Dict[str, Any] = None) -> bool:
    """Test GET /api/contact endpoint (admin-only, disabled unless ADMIN_TOKEN is set)"""
    try:
        if not ADMIN_TOKEN:
            response = requests.get(f"{BACKEND_URL}/api/contact", timeout=10)
            if response.status_code == 404:
                log_test("GET Contacts Protected", True, "Public access disabled as expected")
                return True
            log_test(
                "GET Contacts Protected",
                False,
                f"Expected 404 without admin token but got {response.status_code}",
            )
            return False

        response = requests.get(
            f"{BACKEND_URL}/api/contact",
            headers={"X-Admin-Token": ADMIN_TOKEN},
            timeout=10,
        )

        if response.status_code == 200:
            data = response.json()
            if not isinstance(data, list):
                log_test("GET Contacts", False, f"Expected array but got: {type(data)}")
                return False

            log_test("GET Contacts", True, f"Retrieved {len(data)} contacts")

            if expected_contact and expected_contact.get("id"):
                contact_found = any(contact.get("id") == expected_contact["id"] for contact in data)
                if contact_found:
                    log_test("GET Contacts - Verify Submitted Contact", True, "Previously submitted contact found")
                else:
                    log_test("GET Contacts - Verify Submitted Contact", False, "Previously submitted contact not found")
                    return False

            return True

        log_test("GET Contacts", False, f"Status {response.status_code}: {response.text}")
        return False

    except Exception as e:
        log_test("GET Contacts", False, f"Request error: {str(e)}")
        return False

def main():
    """Run all backend tests"""
    print(f"🚀 Starting Backend API Tests for Wilson Dsouza Portfolio")
    print(f"📍 Backend URL: {BACKEND_URL}")
    print("=" * 60)
    
    # Track test results
    tests_passed = 0
    tests_total = 0
    
    # Test 1: Health Check
    tests_total += 1
    if test_health_check():
        tests_passed += 1
    
    print()
    
    # Test 2: POST contact with valid data
    tests_total += 1
    success, created_contact = test_contact_post_valid()
    if success:
        tests_passed += 1
    
    print()
    
    # Test 3: GET contacts (and verify the posted contact)
    tests_total += 1
    if test_contact_get(created_contact if success else None):
        tests_passed += 1
    
    print()
    
    # Test 4: POST contact with invalid data
    tests_total += 1
    if test_contact_post_invalid():
        tests_passed += 1
    
    print()
    print("=" * 60)
    print(f"📊 TEST SUMMARY")
    print(f"✅ Tests Passed: {tests_passed}/{tests_total}")
    print(f"❌ Tests Failed: {tests_total - tests_passed}/{tests_total}")
    
    if tests_passed == tests_total:
        print("🎉 All tests passed!")
        sys.exit(0)
    else:
        print("⚠️  Some tests failed!")
        sys.exit(1)

if __name__ == "__main__":
    main()