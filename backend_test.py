import requests
import sys
import json
from datetime import datetime

class MetabolicClinicAPITester:
    def __init__(self, base_url="https://future-weight.preview.emergentagent.com"):
        self.base_url = base_url
        self.api_base = f"{base_url}/api"
        self.tests_run = 0
        self.tests_passed = 0
        self.test_results = []

    def log_test_result(self, name, success, details=None):
        """Log test result"""
        self.tests_run += 1
        if success:
            self.tests_passed += 1
        
        result = {
            'test_name': name,
            'success': success,
            'details': details or {},
            'timestamp': datetime.now().isoformat()
        }
        self.test_results.append(result)
        
        status = "✅ PASSED" if success else "❌ FAILED"
        print(f"{status} - {name}")
        if details and not success:
            print(f"   Details: {details}")

    def test_root_endpoint(self):
        """Test the root API endpoint"""
        try:
            response = requests.get(f"{self.api_base}/", timeout=10)
            success = response.status_code == 200
            details = {
                'status_code': response.status_code,
                'response': response.json() if success else response.text[:200]
            }
            self.log_test_result("Root API Endpoint", success, details)
            return success
        except Exception as e:
            self.log_test_result("Root API Endpoint", False, {'error': str(e)})
            return False

    def test_assessment_calculation(self):
        """Test the assessment calculation endpoint"""
        test_data = {
            "age": 35,
            "height": 170,
            "weight": 85,
            "has_diabetes": True,
            "has_fatty_liver": False,
            "has_sleep_apnea": True,
            "has_knee_pain": False,
            "has_hypertension": True
        }
        
        try:
            response = requests.post(
                f"{self.api_base}/assessment/calculate",
                json=test_data,
                headers={'Content-Type': 'application/json'},
                timeout=15
            )
            
            success = response.status_code == 200
            details = {'status_code': response.status_code}
            
            if success:
                result = response.json()
                # Validate response structure
                required_fields = [
                    'chronological_age', 'metabolic_age', 'bmi', 'obesity_risk_score',
                    'current_trajectory', 'treatment_trajectory', 'health_conditions', 'recommendations'
                ]
                
                missing_fields = [field for field in required_fields if field not in result]
                if missing_fields:
                    success = False
                    details['missing_fields'] = missing_fields
                else:
                    details['response'] = {
                        'bmi': result.get('bmi'),
                        'metabolic_age': result.get('metabolic_age'),
                        'obesity_risk_score': result.get('obesity_risk_score'),
                        'trajectory_points': len(result.get('current_trajectory', [])),
                        'has_recommendations': bool(result.get('recommendations'))
                    }
            else:
                details['response'] = response.text[:200]
            
            self.log_test_result("Assessment Calculation", success, details)
            return success, result if success else None
            
        except Exception as e:
            self.log_test_result("Assessment Calculation", False, {'error': str(e)})
            return False, None

    def test_lead_capture(self, assessment_result=None):
        """Test the lead capture endpoint"""
        if not assessment_result:
            # Create a minimal assessment result for testing
            assessment_result = {
                "chronological_age": 35,
                "metabolic_age": 42,
                "bmi": 29.4,
                "obesity_risk_score": 45,
                "current_trajectory": [{"year": 0, "age": 35, "health_score": 45, "weight_change_percent": 0}],
                "treatment_trajectory": [{"year": 0, "age": 35, "health_score": 27, "weight_change_percent": 0}],
                "health_conditions": ["diabetes", "hypertension"],
                "recommendations": "Test recommendation"
            }
        
        test_lead_data = {
            "name": f"Test User {datetime.now().strftime('%H%M%S')}",
            "phone": "9876543210",
            "email": "test@example.com",
            "city": "Bangalore",
            "assessment_data": {
                "age": 35,
                "height": 170,
                "weight": 85,
                "has_diabetes": True,
                "has_fatty_liver": False,
                "has_sleep_apnea": True,
                "has_knee_pain": False,
                "has_hypertension": True
            },
            "assessment_result": assessment_result
        }
        
        try:
            response = requests.post(
                f"{self.api_base}/leads/capture",
                json=test_lead_data,
                headers={'Content-Type': 'application/json'},
                timeout=15
            )
            
            success = response.status_code == 200
            details = {'status_code': response.status_code}
            
            if success:
                result = response.json()
                required_fields = ['id', 'name', 'phone', 'city', 'metabolic_age', 'obesity_risk_score', 'created_at']
                missing_fields = [field for field in required_fields if field not in result]
                
                if missing_fields:
                    success = False
                    details['missing_fields'] = missing_fields
                else:
                    details['response'] = {
                        'lead_id': result.get('id'),
                        'name': result.get('name'),
                        'created_successfully': True
                    }
            else:
                details['response'] = response.text[:200]
            
            self.log_test_result("Lead Capture", success, details)
            return success
            
        except Exception as e:
            self.log_test_result("Lead Capture", False, {'error': str(e)})
            return False

    def test_get_leads(self):
        """Test the get leads endpoint"""
        try:
            response = requests.get(f"{self.api_base}/leads", timeout=10)
            success = response.status_code == 200
            details = {'status_code': response.status_code}
            
            if success:
                leads = response.json()
                details['response'] = {
                    'leads_count': len(leads),
                    'is_array': isinstance(leads, list)
                }
            else:
                details['response'] = response.text[:200]
            
            self.log_test_result("Get Leads", success, details)
            return success
            
        except Exception as e:
            self.log_test_result("Get Leads", False, {'error': str(e)})
            return False

    def test_edge_cases(self):
        """Test edge cases and error handling"""
        # Test invalid assessment data
        try:
            invalid_data = {
                "age": 200,  # Invalid age
                "height": 50,  # Invalid height
                "weight": 10,  # Invalid weight
            }
            
            response = requests.post(
                f"{self.api_base}/assessment/calculate",
                json=invalid_data,
                headers={'Content-Type': 'application/json'},
                timeout=10
            )
            
            # Should return 422 for validation error
            success = response.status_code == 422
            details = {
                'status_code': response.status_code,
                'expected_422': True,
                'response': response.text[:200]
            }
            
            self.log_test_result("Invalid Data Handling", success, details)
            
        except Exception as e:
            self.log_test_result("Invalid Data Handling", False, {'error': str(e)})

    def run_all_tests(self):
        """Run all backend API tests"""
        print("🚀 Starting Metabolic Clinic Backend API Tests")
        print(f"📍 Testing against: {self.base_url}")
        print("=" * 60)
        
        # Test basic connectivity
        if not self.test_root_endpoint():
            print("❌ Root endpoint failed - stopping tests")
            return False
        
        # Test assessment calculation
        assessment_success, assessment_result = self.test_assessment_calculation()
        
        # Test lead capture (with real assessment result if available)
        self.test_lead_capture(assessment_result)
        
        # Test get leads
        self.test_get_leads()
        
        # Test error handling
        self.test_edge_cases()
        
        # Print final results
        print("\n" + "=" * 60)
        print(f"📊 Test Results: {self.tests_passed}/{self.tests_run} tests passed")
        success_rate = (self.tests_passed / self.tests_run) * 100 if self.tests_run > 0 else 0
        print(f"📈 Success Rate: {success_rate:.1f}%")
        
        # Return True if 80% or more tests passed
        return success_rate >= 80.0

def main():
    tester = MetabolicClinicAPITester()
    success = tester.run_all_tests()
    
    # Save detailed results
    results_file = f"/app/test_results_backend_{datetime.now().strftime('%Y%m%d_%H%M%S')}.json"
    with open(results_file, 'w') as f:
        json.dump({
            'summary': {
                'total_tests': tester.tests_run,
                'passed_tests': tester.tests_passed,
                'success_rate': (tester.tests_passed / tester.tests_run * 100) if tester.tests_run > 0 else 0,
                'timestamp': datetime.now().isoformat()
            },
            'detailed_results': tester.test_results
        }, f, indent=2)
    
    print(f"\n📝 Detailed results saved to: {results_file}")
    
    return 0 if success else 1

if __name__ == "__main__":
    sys.exit(main())