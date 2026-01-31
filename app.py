from flask import Flask, request, jsonify, render_template
from flask_sqlalchemy import SQLAlchemy
from dotenv import load_dotenv
import os

load_dotenv()

app = Flask(__name__)

user = os.getenv('mysql_user')
password = os.getenv('mysql_password')
host = os.getenv('mysql_host')
database = os.getenv('mysql_db')

db_uri = f"mysql+mysqlconnector://{user}:{password}@{host}/{database}"

app.config['SQLALCHEMY_DATABASE_URI'] = db_uri
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

db = SQLAlchemy(app)

class Task(db.Model):
    id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    title = db.Column(db.String(100), nullable=False)
    description = db.Column(db.String(255))
    status = db.Column(db.String(20), default='Pending')

    def convert_to_dict(self):
        return {
            'id': self.id,
            'title':self.title,
            'description':self.description,
            'status':self.status
        }
    
with app.app_context():
    db.create_all()


@app.route('/')
def index():
    return render_template('index.html')

# Create Task
@app.route('/api/tasks', methods=['POST'])
def create_task():
    data = request.json
    if not data or 'title' not in data:
        return jsonify({'error': 'Title is required'}), 400
    
    task = Task(
        title = data['title'],
        description = data.get('description',''),
        status = data.get('status')
    )

    db.session.add(task)
    db.session.commit()

    return jsonify(task.convert_to_dict()), 201

# Read Tasks
@app.route('/api/tasks', methods=['GET'])
def read_tasks():
    tasks = Task.query.all()
    tasks_list = [task.convert_to_dict() for task in tasks]
    return jsonify(tasks_list)

# Update Task
@app.route('/api/tasks/<int:id>', methods=['PUT'])
def update_task(id):
    if not Task.query.all():
        return jsonify({'error': 'No tasks available to update'}), 405
    
    data = request.json
    if not data:
        return jsonify({'error': 'No data provided'}), 400
    
    task = Task.query.get(id)
    if not task:
        return jsonify({'error': 'Task not found'}), 404
    
    #update
    task.title = data.get('title', task.title)
    task.description = data.get('description', task.description)
    task.status = data.get('status', task.status)

    db.session.commit()

    return jsonify(task.convert_to_dict())

#delete task
@app.route('/api/tasks/<int:id>', methods=['DELETE'])
def delete_task(id):
    if not Task.query.all():
        return jsonify({'error': 'Cannot Delete from empty task list'}), 405
    
    task = Task.query.get(id)
    if not task:
        return jsonify({'error': 'Task not found'}), 404

    db.session.delete(task)
    db.session.commit()

    return jsonify({'message': 'Task deleted successfully'})

if __name__ == '__main__':
    app.run(debug=True)