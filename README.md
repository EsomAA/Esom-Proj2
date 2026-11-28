\# Therapy Management System



\## Overview



A full-stack web application designed to manage therapists, clients and therapy sessions through a centralised interface.



Developed as a university project to demonstrate full-stack development, REST API integration and relational database management.



\## Features



\- Therapist management

\- Client management

\- Therapy session management

\- React-based user interface

\- REST API built with Express.js

\- MySQL database integration

\- Environment-based database configuration



\## Technologies Used



| Technology | Purpose |

|---|---|

| React | Frontend development |

| JavaScript | Application logic |

| Node.js | Backend runtime |

| Express.js | REST API development |

| MySQL | Relational database |

| dotenv | Environment configuration |

| Git | Version control |



\## Project Structure



```text

Esom-Proj2/

├── backend/

│   ├── server.js

│   ├── .env.example

│   ├── package.json

│   └── package-lock.json

├── therapy1/

│   ├── public/

│   ├── src/

│   │   ├── App.js

│   │   ├── ClientPage.js

│   │   ├── TherapistPage.js

│   │   ├── SessionPage.js

│   │   └── index.js

│   └── package.json

├── .gitignore

└── README.md

```



\## Installation and Setup



Clone the repository:



```bash

git clone https://github.com/EsomAA/Esom-Proj2.git

cd Esom-Proj2

```



\### Backend



```bash

cd backend

npm install

```



Create a `.env` file using `.env.example` as a reference and provide valid MySQL database credentials.



Start the backend:



```bash

node server.js

```



The backend runs on `http://localhost:5001`.



\### Frontend



Open a separate terminal from the project root:



```bash

cd therapy1

npm install

npm start

```



The frontend runs on `http://localhost:3000`.



\## Database Requirements



The application requires a configured MySQL database containing the relevant therapist, client and session tables.



The original university database is currently unavailable to the application due to an authentication issue. A compatible database must be configured for full functionality.



\## Future Improvements



\- Improved user interface and responsive design

\- User authentication and role-based access

\- Input validation and error handling

\- Local database setup with sample data

\- Automated testing



\## Author



Esom Agumadu



Computer Science and Software Engineering — Maynooth University.

