let statuscode = 401;

switch(statuscode){
    case 200:
        console.log('status code : 200 Result : PASS -')
        console.log("PASS - OK: Request successful")
        break;
    case 201:
        console.log('status code : 201 Result : PASS -')
        console.log("PASS - Created: Resource created successfully")
        break;
    case 301:
        console.log('status code : 301 Result : WARNING -')
        console.log("WARNING - Moved Permanently: URL has changed")
        break;
    case 400:
        console.log('status code : 400 Result : FAIL -')
        console.log("FAIL - Bad Request: Check request payload")
        break;
    case 401:
        console.log('status code : 401 Result : FAIL -')
        console.log("FAIL - Unauthorized: Check auth token")
        break;
    case 403:
        console.log('status code : 403 Result : FAIL -')
        console.log("FAIL - Forbidden: Insufficient permissions")
        break;
    case 404:
        console.log('status code : 404 Result : FAIL -')
        console.log("FAIL - Not Found: Check endpoint URL")
        break;
    case 500:
        console.log('status code : 500 Result : FAIL -')
        console.log("FAIL - Internal Server Error: Backend issue")
        break;
    default:
        console.log('status code : Any other Result : UNKNOWN -')
        console.log("UNKNOWN - Unhandled status code")

    
}
