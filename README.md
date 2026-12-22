
> MVC Folder Structure


react-axios-crud-mvc/
├──> public/
│   └──> index.html
├── >src/
│   ├── > models/
│   │   └── > UserModel.js          # Data normalization, validation & Axios CRUD API calls
│   ├──> controllers/
│   │   └── >useUserController.js  # State management, add/edit/delete handlers
│   ├── views/
│   │   ├──> components/
│   │   │   ├── UserForm.jsx      # Inline First Name / Last Name / Add (or Update) bar
│   │   │   └── UserTable.jsx     # Bordered ID / First Name / Last Name / Actions table
│   │   └── UserCrudView.jsx      # Main white card container ("Axios CRUD API / Happy Api")
│   ├── styles/
│   │   └── App.css               # Clean light UI styling matching screenshot
│   ├── App.jsx                   # Connects Controller to View
│   └── index.js                  # React DOM root entry
└── package.json
'

  Start::
 Run 'npm install' in the project directory.
 Run 'npm start' to launch the app at 'http://localhost:3000'.
