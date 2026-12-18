const github = 'https://github.com/Shreyank5478';
const isl = 'https://github.com/ISL-Connect/isl-gesture-recognition';
const vault = github + '/developer-snippet-vault';
const campus = github + '/Smart-Campus-Service-Management';

export const projects = [
  {
    id: 'isl', title: 'ISL Connect', role: 'Team · ML, API & UI',
    pitch: 'I did most of the development on our team’s Indian Sign Language app, from training the model and building the Flask API to creating Challenge Mode.',
    decision: 'A learner needs to see the reference sign and their own hand at the same time. The practice screen puts the reference chart beside the camera and shows when the prediction is stable.',
    tags: ['Python', 'MediaPipe', 'scikit-learn', 'Flask', 'React', 'TypeScript', 'Firebase'],
    steps: [
      ['Learn', 'Watch a lesson', 'A learner chooses a number and jumps to its timestamp in the lesson video. The reference chart stays in view.'],
      ['Practise', 'Try the sign', 'The webcam captures a hand shape. The team’s recognition system uses MediaPipe landmarks to predict the sign. The interface shows the prediction and its confidence.'],
      ['Progress', 'Follow the next challenge', 'Challenge Mode gives the learner a target sign. The achievements view brings together XP, badges and practice streaks.'],
    ],
    evidence: 'Practice screen changes', proof: isl + '/commit/316ff39352c391a0a55fea12db80b74dc10d844d',
    repo: isl, live: 'https://sign-language-learner-de.web.app/', access: 'Practice requires sign-in and camera access.',
  },
  {
    id: 'snippetvault', title: 'Developer Snippet Vault', role: 'Solo · API & testing',
    pitch: 'Save code from a browser or terminal. I built a Flask API with private snippets, hashed API keys and 22 automated tests for the app and CLI.',
    decision: 'The first version lost snippets on restart. I replaced in-memory storage with SQLite locally and PostgreSQL on Neon for deployment. Alembic manages schema changes.',
    tags: ['Python', 'Flask', 'PostgreSQL', 'SQLite', 'pytest', 'Docker', 'Alembic'],
    steps: [
      ['Save', 'Save a command', 'A developer saves a Git command from the CLI. The browser and CLI use the same API, which validates the input and associates the snippet with the key owner.'],
      ['Retrieve', 'Find it again', 'The developer opens the web app with the same key. The stored snippet appears with its original whitespace, even after the service restarts.'],
      ['Verify', 'Check access from a second account', 'In my isolation test, a second user sees an empty list. Trying to delete the first user’s snippet returns HTTP 404. The test checks both responses.'],
    ],
    evidence: 'User isolation test', proof: vault + '/blob/main/tests/test_app.py#L137-L155',
    repo: vault, live: 'https://developer-snippet-vault.onrender.com/app', access: 'The demo may take a minute to start. It uses an API key.',
  },
  {
    id: 'campusserve', title: 'Smart Campus', role: 'Solo · Web application',
    pitch: 'Track a campus repair from report to resolution. I built separate views for students, technicians and admins with live status updates.',
    decision: 'New requests briefly appeared twice. React added the ticket manually and the Firestore listener added it again. I removed the manual update so one listener controls the list.',
    tags: ['React', 'TypeScript', 'Firebase', 'Firestore'],
    steps: [
      ['Student', 'Report a broken projector', 'A student submits a classroom location, a description and an optional photo. A pending request appears in their history.'],
      ['Admin', 'Assign the repair', 'An administrator sees requests across campus and assigns the projector ticket to a technician. Unassigned work also appears in the staff queue.'],
      ['Technician', 'Resolve the ticket', 'The technician updates the repair status and marks it resolved. The student sees the change through the Firestore listener without refreshing the page.'],
    ],
    evidence: 'Duplicate ticket fix', proof: campus + '/commit/2b7086f9f39dc84d4e390ca8103b7c96a866732b',
    repo: campus, live: 'https://campus-fdb87.web.app/', access: 'The dashboards require sign-in.',
  },
];

export type Project = typeof projects[number];
