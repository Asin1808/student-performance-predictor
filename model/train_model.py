# train_model.py

import pickle
from sklearn.linear_model import LinearRegression
import numpy as np

# Dummy training data
X = np.array([[50], [60], [70], [80], [90]])
y = np.array([55, 65, 75, 85, 95])

model = LinearRegression()
model.fit(X, y)

# Save model to file
with open('model.pkl', 'wb') as f:
    pickle.dump(model, f)
