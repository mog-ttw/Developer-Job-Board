# Developer Job Board

Job search app for developers. Search, filter, and sort job listings from multiple sources.

## 📹 Demo Video

[![Demo Video](https://img.youtube.com/vi/xH5Ealo4j-8/maxresdefault.jpg)](https://youtu.be/xH5Ealo4j-8)

**Click the image above to watch the demo video**

## Features

- Search jobs by title, company, or keywords
- Filter by location, job type, and salary
- Sort by relevance, date, or salary
- Light/dark theme toggle
- Responsive design

## 🚀 How It Works

This is a job search website for developers. When you open it, you see a search box and some filters.

You type what you're looking for—like "software engineer" or "web developer"—and click Search. The website sends your search to a job database called JSearch, which has listings from sites like LinkedIn and Indeed.

The website shows you matching jobs. Each job card shows the title, company name, where it's located, whether it's full-time or part-time, the salary if available, and when it was posted. You can click "Apply Now" to go to the original job posting.

You can also filter results. You can search by location—like "Lagos" or "Remote"—choose a job type like Full Time or Contract, set a minimum salary, and sort by date or salary.

There's a dark mode button in the top right to switch between light and dark themes. Your preference is saved, so it remembers your choice next time.

To use it, you need an API key from RapidAPI—think of it as a password that lets the website talk to the job database. You put that key in a file called config.js, and then the website can fetch jobs for you.

That's it. It's a simple tool that helps developers find job opportunities in one place.

## Technology Stack

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **API**: JSearch API via RapidAPI
- **Architecture**: Client-side application with RESTful API integration

## Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- A RapidAPI account (free tier available)
- A JSearch API subscription (free tier available)

## Setup Instructions

### 1. Get Your API Key

1. Visit [RapidAPI](https://rapidapi.com/) and create a free account
2. Navigate to the [JSearch API page](https://rapidapi.com/letscrape-6bRBa3QguO5/api/jsearch)
3. Subscribe to the free tier (or paid tier if needed)
4. Copy your API key from the RapidAPI dashboard

### 2. Configure the Application

1. Copy the example configuration file:
   ```bash
   cp config.js.example config.js
   ```

2. Open `config.js` and replace `YOUR_API_KEY_HERE` with your actual RapidAPI key:
   ```javascript
   const config = {
       apiKey: 'your-actual-api-key-here'
   };
   ```

3. **Important**: Never commit `config.js` to version control. It's already included in `.gitignore`.

### 3. Run the Application Locally

#### Option 1: Simple HTTP Server (Python)

If you have Python installed:
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

Then open your browser and navigate to: `http://localhost:8000`

#### Option 2: Node.js HTTP Server

If you have Node.js installed:
```bash
npx http-server -p 8000
```

Then open your browser and navigate to: `http://localhost:8000`

#### Option 3: VS Code Live Server

If you're using Visual Studio Code:
1. Install the "Live Server" extension
2. Right-click on `index.html`
3. Select "Open with Live Server"

## Usage

1. **Search for Jobs**: Enter a job title, company name, or keywords in the search bar (e.g., "software engineer", "web developer", "data scientist")

2. **Filter Results**:
   - **Location**: Enter a city, state, or "Remote" to filter by location
   - **Job Type**: Select Full Time, Part Time, Contract, or Internship
   - **Min Salary**: Enter a minimum salary threshold

3. **Sort Results**: Choose how to sort the results:
   - Relevance (default)
   - Date Posted (newest first)
   - Salary (High to Low)
   - Salary (Low to High)

4. **View Job Details**: Click on "Apply Now" or "View Details" to see the full job posting on the original job board

5. **Clear Filters**: Click "Clear Filters" to reset all filters and start a new search

## API Information

This application uses the **JSearch API** provided by RapidAPI:

- **API Provider**: [JSearch API](https://rapidapi.com/letscrape-6bRBa3QguO5/api/jsearch)
- **Documentation**: Available on the RapidAPI page
- **Rate Limits**: Varies by subscription tier (check your RapidAPI dashboard)
- **Data Sources**: Aggregates jobs from multiple job boards including LinkedIn, Indeed, and others

### API Credits

Special thanks to the JSearch API team for providing access to comprehensive job search data.

## Error Handling

The application includes comprehensive error handling for:

- **Invalid API Key**: Displays a clear error message if the API key is missing or invalid
- **Rate Limit Exceeded**: Notifies users when API rate limits are reached
- **Network Errors**: Handles connection issues gracefully
- **No Results**: Provides helpful feedback when no jobs match the search criteria
- **API Downtime**: Shows user-friendly error messages if the API is unavailable

## Security Considerations

⚠️ **Important Security Notes**:

1. **API Key Protection**: 
   - The `config.js` file is excluded from version control (`.gitignore`)
   - For production deployments, API keys should be handled server-side, not in client-side JavaScript
   - Consider using environment variables or a backend proxy for API calls

2. **CORS**: The application makes direct API calls from the browser. Some APIs may have CORS restrictions that require a backend proxy.

3. **Input Validation**: All user inputs are sanitized to prevent XSS attacks.

## Deployment Instructions

### Part Two: Server Deployment

This section covers deploying the application to web servers (Web01, Web02) and configuring a load balancer (Lb01).

#### Prerequisites

- Access to Web01, Web02 (web servers)
- Access to Lb01 (load balancer)
- SSH access to all servers
- Basic knowledge of web server configuration (Apache/Nginx)

#### Step 1: Prepare Application Files

1. Ensure all application files are ready:
   - `index.html`
   - `styles.css`
   - `app.js`
   - `config.js` (with API key configured)
   - `config.js.example`
   - `.gitignore`
   - `README.md`

2. **Important**: Before deploying, ensure `config.js` contains the production API key. Do not commit this file to version control.

#### Step 2: Deploy to Web01

1. Connect to Web01 via SSH:
   ```bash
   ssh user@web01-ip-address
   ```

2. Navigate to the web server directory (typically `/var/www/html` for Apache or `/usr/share/nginx/html` for Nginx):
   ```bash
   cd /var/www/html
   # or
   cd /usr/share/nginx/html
   ```

3. Create a directory for the application:
   ```bash
   sudo mkdir -p jobboard
   cd jobboard
   ```

4. Transfer files to Web01 (from your local machine):
   ```bash
   # Using SCP
   scp index.html styles.css app.js config.js user@web01-ip:/var/www/html/jobboard/
   
   # Or using SFTP, Git, or other file transfer methods
   ```

5. Set proper permissions:
   ```bash
   sudo chown -R www-data:www-data /var/www/html/jobboard
   sudo chmod -R 755 /var/www/html/jobboard
   ```

6. Verify the deployment:
   - Access `http://web01-ip-address/jobboard/` in a browser
   - Ensure the application loads correctly

#### Step 3: Deploy to Web02

Repeat the same steps for Web02:

1. Connect to Web02:
   ```bash
   ssh user@web02-ip-address
   ```

2. Navigate to web directory and create application folder:
   ```bash
   cd /var/www/html
   sudo mkdir -p jobboard
   cd jobboard
   ```

3. Transfer files:
   ```bash
   scp index.html styles.css app.js config.js user@web02-ip:/var/www/html/jobboard/
   ```

4. Set permissions:
   ```bash
   sudo chown -R www-data:www-data /var/www/html/jobboard
   sudo chmod -R 755 /var/www/html/jobboard
   ```

5. Verify deployment on Web02

#### Step 4: Configure Load Balancer (Lb01)

The load balancer configuration depends on the software being used. Common options include:

##### Option A: Nginx Load Balancer

1. Connect to Lb01:
   ```bash
   ssh user@lb01-ip-address
   ```

2. Edit Nginx configuration:
   ```bash
   sudo nano /etc/nginx/sites-available/default
   # or
   sudo nano /etc/nginx/nginx.conf
   ```

3. Add upstream configuration and server block:
   ```nginx
   upstream jobboard_backend {
       least_conn;  # Use least connections algorithm
       server web01-ip-address:80;
       server web02-ip-address:80;
   }

   server {
       listen 80;
       server_name lb01-domain-or-ip;

       location / {
           proxy_pass http://jobboard_backend;
           proxy_set_header Host $host;
           proxy_set_header X-Real-IP $remote_addr;
           proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
           proxy_set_header X-Forwarded-Proto $scheme;
       }
   }
   ```

4. Test configuration:
   ```bash
   sudo nginx -t
   ```

5. Reload Nginx:
   ```bash
   sudo systemctl reload nginx
   ```

##### Option B: Apache Load Balancer (mod_proxy_balancer)

1. Connect to Lb01 and enable required modules:
   ```bash
   sudo a2enmod proxy
   sudo a2enmod proxy_http
   sudo a2enmod proxy_balancer
   sudo a2enmod lbmethod_byrequests
   ```

2. Edit Apache configuration:
   ```bash
   sudo nano /etc/apache2/sites-available/000-default.conf
   ```

3. Add configuration:
   ```apache
   <Proxy "balancer://jobboard_cluster">
       BalancerMember "http://web01-ip-address:80" loadfactor=1
       BalancerMember "http://web02-ip-address:80" loadfactor=1
       ProxySet lbmethod=byrequests
   </Proxy>

   <VirtualHost *:80>
       ServerName lb01-domain-or-ip
       
       ProxyPreserveHost On
       ProxyPass / balancer://jobboard_cluster/
       ProxyPassReverse / balancer://jobboard_cluster/
   </VirtualHost>
   ```

4. Restart Apache:
   ```bash
   sudo systemctl restart apache2
   ```

##### Option C: HAProxy

1. Install HAProxy (if not installed):
   ```bash
   sudo apt-get update
   sudo apt-get install haproxy
   ```

2. Edit HAProxy configuration:
   ```bash
   sudo nano /etc/haproxy/haproxy.cfg
   ```

3. Add configuration:
   ```haproxy
   frontend jobboard_frontend
       bind *:80
       default_backend jobboard_backend

   backend jobboard_backend
       balance roundrobin
       server web01 web01-ip-address:80 check
       server web02 web02-ip-address:80 check
   ```

4. Restart HAProxy:
   ```bash
   sudo systemctl restart haproxy
   ```

#### Step 5: Testing the Load Balancer

1. **Access via Load Balancer**: 
   - Open browser and navigate to `http://lb01-ip-address/` or `http://lb01-domain/`
   - Verify the application loads correctly

2. **Test Load Distribution**:
   - Monitor server logs on both Web01 and Web02
   - Make multiple requests through the load balancer
   - Verify requests are being distributed between both servers
   
   Example log monitoring:
   ```bash
   # On Web01
   sudo tail -f /var/log/apache2/access.log
   
   # On Web02
   sudo tail -f /var/log/apache2/access.log
   ```

3. **Test Failover** (Optional):
   - Temporarily stop the web server on one backend
   - Verify the load balancer routes traffic to the remaining server
   - Restart the stopped server and verify it rejoins the pool

4. **Performance Testing**:
   - Use tools like `ab` (Apache Bench) or `curl` to test:
   ```bash
   ab -n 100 -c 10 http://lb01-ip-address/
   ```

#### Step 6: Firewall Configuration

Ensure firewall rules allow traffic:

```bash
# On Web01 and Web02
sudo ufw allow 80/tcp
sudo ufw allow 22/tcp  # SSH

# On Lb01
sudo ufw allow 80/tcp
sudo ufw allow 22/tcp
```

#### Troubleshooting

1. **Application not loading**:
   - Check web server status: `sudo systemctl status apache2` or `sudo systemctl status nginx`
   - Verify file permissions
   - Check web server error logs: `/var/log/apache2/error.log` or `/var/log/nginx/error.log`

2. **Load balancer not distributing traffic**:
   - Verify backend servers are accessible from the load balancer
   - Check load balancer configuration syntax
   - Review load balancer logs

3. **API errors**:
   - Verify `config.js` is present on both web servers with correct API key
   - Check browser console for CORS or API errors
   - Verify API key is valid and not rate-limited

## Project Structure

```
PAWPI/
├── index.html              # Main HTML file
├── styles.css              # Stylesheet
├── app.js                  # Application logic
├── config.js              # API configuration (not in git)
├── config.js.example      # Example configuration file
├── .gitignore             # Git ignore file
└── README.md              # This file
```

## Future Enhancements (Bonus Tasks)

Potential improvements for extra credit:

1. **User Authentication**: Add user accounts to save favorite jobs and search history
2. **Caching**: Implement client-side caching to reduce API calls and improve performance
3. **Docker Containerization**: Package the application in Docker containers for easier deployment
4. **CI/CD Pipeline**: Set up automated testing and deployment using GitHub Actions or similar
5. **Advanced Security**: Implement additional input validation, rate limiting, and security headers
6. **Data Visualization**: Add charts and graphs showing job market trends
7. **Email Alerts**: Allow users to set up job alerts for specific search criteria

## License

This project is created for educational purposes as part of an assignment.

## Author

Developed as part of the PAWPI assignment focusing on external API integration and web server deployment.

## Acknowledgments

- JSearch API for providing job search data
- RapidAPI for the API marketplace platform

