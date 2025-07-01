from flask import Flask, render_template, request
import pickle

app = Flask(__name__)

# Load trained model
model = pickle.load(open('model.pkl', 'rb'))

@app.route('/')
def home():
    return render_template('index.html')

@app.route('/predict', methods=['POST'])
def predict():
    if request.method == 'POST':
        marks = float(request.form['marks'])
        prediction = model.predict([[marks]])
        return render_template('result.html', prediction=round(prediction[0], 2))

if __name__ == '__main__':
    app.run(debug=True)
