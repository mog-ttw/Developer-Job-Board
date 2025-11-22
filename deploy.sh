#!/bin/bash
set -e

WEB01_IP="web01-ip-address"
WEB01_USER="your-username"
WEB01_PATH="/var/www/html/jobboard"

WEB02_IP="web02-ip-address"
WEB02_USER="your-username"
WEB02_PATH="/var/www/html/jobboard"

FILES="index.html styles.css app.js config.js"

GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m'

echo -e "${YELLOW}Deploying Job Board...${NC}"

deploy_to_server() {
    local SERVER_IP=$1
    local SERVER_USER=$2
    local SERVER_PATH=$3
    local SERVER_NAME=$4
    
    echo -e "\n${YELLOW}Deploying to ${SERVER_NAME}...${NC}"
    
    ssh ${SERVER_USER}@${SERVER_IP} "sudo mkdir -p ${SERVER_PATH}"
    
    echo "Copying files..."
    for file in $FILES; do
        if [ -f "$file" ]; then
            scp "$file" ${SERVER_USER}@${SERVER_IP}:~/
            ssh ${SERVER_USER}@${SERVER_IP} "sudo mv ~/$file ${SERVER_PATH}/"
            echo -e "${GREEN}✓${NC} $file"
        else
            echo -e "${RED}✗${NC} $file not found!"
        fi
    done

    echo "Setting permissions..."
    ssh ${SERVER_USER}@${SERVER_IP} "sudo chown -R www-data:www-data ${SERVER_PATH} && sudo chmod -R 755 ${SERVER_PATH}"
    
    echo -e "${GREEN}✓ ${SERVER_NAME} done${NC}"
}

case "$1" in
    web01)
        deploy_to_server $WEB01_IP $WEB01_USER $WEB01_PATH "Web01"
        ;;
    web02)
        deploy_to_server $WEB02_IP $WEB02_USER $WEB02_PATH "Web02"
        ;;
    both)
        deploy_to_server $WEB01_IP $WEB01_USER $WEB01_PATH "Web01"
        deploy_to_server $WEB02_IP $WEB02_USER $WEB02_PATH "Web02"
        ;;
    *)
        echo "Usage: $0 [web01|web02|both]"
        exit 1
        ;;
esac

echo -e "\n${GREEN}Done!${NC}"
echo "Test: http://${WEB01_IP}/jobboard/ or http://${WEB02_IP}/jobboard/"
