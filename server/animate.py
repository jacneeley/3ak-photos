from config import db
import time

keys = []
# keys = list(db.each().val().keys())
for i in db.each():
    keys.append(list(i.val().keys()))
keys = sum(keys,[])
print(keys)

def animate():
    i = 0
    while i == 0:
        for i in range(len(db.val())):
            print(db.val()[i].get(keys[i]))
            time.sleep(5)
        i = 0

animate()