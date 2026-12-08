
#!/usr/bin/env bash

BASE_URL="${API_BASE_URL:-http://127.0.0.1:8000/api}"
PASS=0
FAIL=0

GREEN='\033[0;32m'
RED='\033[0;31m'
NC='\033[0m'

test_api() {
    local name="$1"
    local method="$2"
    local endpoint="$3"
    local expected_status="$4"
    local data="${5:-}"

    echo -n "Testing: $name ... "

    if [[ -n "$data" ]]; then
        response=$(curl -s -w "\n%{http_code}" \
            -X "$method" \
            -H "Accept: application/json" \
            -H "Content-Type: application/json" \
            -d "$data" \
            "$BASE_URL$endpoint")
    else
        response=$(curl -s -w "\n%{http_code}" \
            -X "$method" \
            -H "Accept: application/json" \
            "$BASE_URL$endpoint")
    fi

    status=$(echo "$response" | tail -n1)
    body=$(echo "$response" | sed '$d')

    if [[ "$status" == "$expected_status" ]]; then
        echo -e "${GREEN}PASS ($status)${NC}"
        ((PASS++))
    else
        echo -e "${RED}FAIL (Expected $expected_status, got $status)${NC}"
        echo "$body"
        ((FAIL++))
    fi

    LAST_BODY="$body"
}

echo "=================================="
echo "       DZ IT API TEST SUITE"
echo "=================================="
echo "API: $BASE_URL"
echo

# 1. French services list
test_api "Services list - FR" \
    GET "/services?locale=fr" 200

if ! echo "$LAST_BODY" | jq -e '.data | length > 0' >/dev/null; then
    echo -e "${RED}FAIL: Invalid services list${NC}"
    ((FAIL++))
else
    echo "  Services found: $(echo "$LAST_BODY" | jq '.data | length')"
fi

# 2. Arabic services list
test_api "Services list - AR" \
    GET "/services?locale=ar" 200

echo "$LAST_BODY" | jq -e '.data | length > 0' >/dev/null || {
    echo -e "${RED}FAIL: Invalid Arabic services list${NC}"
    ((FAIL++))
}

# 3. Individual service details
SLUGS=(
    "solutions-it"
    "telephonie-collaboration"
    "equipements"
    "infrastructure"
    "systemes-securite"
    "affichage"
)

for slug in "${SLUGS[@]}"; do
    test_api "Service detail - $slug" \
        GET "/services/$slug?locale=fr" 200

    echo "$LAST_BODY" | jq -e \
        '.data.slug and .data.title and .data.capabilities and .data.benefits' \
        >/dev/null || {
            echo -e "${RED}FAIL: Missing service fields ($slug)${NC}"
            ((FAIL++))
        }
done

# 4. Contact API - optional
if [[ "${RUN_CONTACT_TEST:-0}" == "1" ]]; then
    CONTACT_DATA=$(jq -n \
        --arg name "DZ IT API Test" \
        --arg email "api-test@example.com" \
        --arg message "Automated API test message. Please ignore." \
        '{
            name: $name,
            email: $email,
            service: "Solutions IT",
            message: $message
        }')

    test_api "Contact message submission" \
        POST "/contact-messages" 201 "$CONTACT_DATA"
else
    echo
    echo "Contact POST test skipped."
    echo "Set RUN_CONTACT_TEST=1 to enable it."
fi

echo
echo "=================================="
echo "             RESULTS"
echo "=================================="
echo -e "${GREEN}PASSED: $PASS${NC}"
echo -e "${RED}FAILED: $FAIL${NC}"
echo "=================================="

if (( FAIL > 0 )); then
    exit 1
fi
