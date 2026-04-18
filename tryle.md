# 📋 Project Tryle

```
(venv) PS C:\Users\karan\Documents\Sagathon\root\ml-service> python --version
Python 3.13.0
```
```
(venv) PS C:\Users\karan\Documents\Sagathon\root\ml-service> deactivate
PS C:\Users\karan\Documents\Sagathon\root\ml-service> py -3.10 -m venv venv
PS C:\Users\karan\Documents\Sagathon\root\ml-service> venv\Scripts\activate
(venv) PS C:\Users\karan\Documents\Sagathon\root\ml-service> python --version
Python 3.10.11

```
```
(venv) PS C:\Users\karan\Documents\Sagathon\root\ml-service> python -m pip install --upgrade pip
Requirement already satisfied: pip in c:\users\karan\documents\sagathon\root\ml-service\venv\lib\site-packages (23.0.1)
Collecting pip
  Downloading pip-26.0.1-py3-none-any.whl (1.8 MB)
     ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ 1.8/1.8 MB 521.7 kB/s eta 0:00:00
Installing collected packages: pip
  Attempting uninstall: pip
    Found existing installation: pip 23.0.1
    Uninstalling pip-23.0.1:
      Successfully uninstalled pip-23.0.1
Successfully installed pip-26.0.1
WARNING: There was an error checking the latest version of pip.

```
```
(venv) PS C:\Users\karan\Documents\Sagathon\root\ml-service> pip install -r requirements.txt
Collecting fastapi==0.104.1 (from -r requirements.txt (line 1))
  Using cached fastapi-0.104.1-py3-none-any.whl.metadata (24 kB)
Collecting uvicorn==0.24.0 (from -r requirements.txt (line 2))
  Using cached uvicorn-0.24.0-py3-none-any.whl.metadata (6.4 kB)
Collecting pandas==2.1.3 (from -r requirements.txt (line 3))
  Downloading pandas-2.1.3-cp310-cp310-win_amd64.whl.metadata (18 kB)
Collecting scikit-learn==1.3.2 (from -r requirements.txt (line 4))
  Downloading scikit_learn-1.3.2-cp310-cp310-win_amd64.whl.metadata (11 kB)
Collecting joblib==1.3.2 (from -r requirements.txt (line 5))
  Downloading joblib-1.3.2-py3-none-any.whl.metadata (5.4 kB)
Collecting python-multipart==0.0.6 (from -r requirements.txt (line 6))
  Downloading python_multipart-0.0.6-py3-none-any.whl.metadata (2.5 kB)
Collecting numpy==1.26.2 (from -r requirements.txt (line 7))
  Downloading numpy-1.26.2-cp310-cp310-win_amd64.whl.metadata (61 kB)
Collecting anyio<4.0.0,>=3.7.1 (from fastapi==0.104.1->-r requirements.txt (line 1))
  Downloading anyio-3.7.1-py3-none-any.whl.metadata (4.7 kB)
Collecting pydantic!=1.8,!=1.8.1,!=2.0.0,!=2.0.1,!=2.1.0,<3.0.0,>=1.7.4 (from fastapi==0.104.1->-r requirements.txt (line 1))
  Downloading pydantic-2.13.2-py3-none-any.whl.metadata (108 kB)
Collecting starlette<0.28.0,>=0.27.0 (from fastapi==0.104.1->-r requirements.txt (line 1))
  Downloading starlette-0.27.0-py3-none-any.whl.metadata (5.8 kB)
Collecting typing-extensions>=4.8.0 (from fastapi==0.104.1->-r requirements.txt (line 1))
  Downloading typing_extensions-4.15.0-py3-none-any.whl.metadata (3.3 kB)
Collecting click>=7.0 (from uvicorn==0.24.0->-r requirements.txt (line 2))
  Downloading click-8.3.2-py3-none-any.whl.metadata (2.6 kB)
Collecting h11>=0.8 (from uvicorn==0.24.0->-r requirements.txt (line 2))
  Downloading h11-0.16.0-py3-none-any.whl.metadata (8.3 kB)
Collecting python-dateutil>=2.8.2 (from pandas==2.1.3->-r requirements.txt (line 3))
  Using cached python_dateutil-2.9.0.post0-py2.py3-none-any.whl.metadata (8.4 kB)
Collecting pytz>=2020.1 (from pandas==2.1.3->-r requirements.txt (line 3))
  Downloading pytz-2026.1.post1-py2.py3-none-any.whl.metadata (22 kB)
Collecting tzdata>=2022.1 (from pandas==2.1.3->-r requirements.txt (line 3))
  Downloading tzdata-2026.1-py2.py3-none-any.whl.metadata (1.4 kB)
Collecting scipy>=1.5.0 (from scikit-learn==1.3.2->-r requirements.txt (line 4))
  Downloading scipy-1.15.3-cp310-cp310-win_amd64.whl.metadata (60 kB)
Collecting threadpoolctl>=2.0.0 (from scikit-learn==1.3.2->-r requirements.txt (line 4))
  Downloading threadpoolctl-3.6.0-py3-none-any.whl.metadata (13 kB)
Collecting idna>=2.8 (from anyio<4.0.0,>=3.7.1->fastapi==0.104.1->-r requirements.txt (line 1))
  Downloading idna-3.11-py3-none-any.whl.metadata (8.4 kB)
Collecting sniffio>=1.1 (from anyio<4.0.0,>=3.7.1->fastapi==0.104.1->-r requirements.txt (line 1))
  Downloading sniffio-1.3.1-py3-none-any.whl.metadata (3.9 kB)
Collecting exceptiongroup (from anyio<4.0.0,>=3.7.1->fastapi==0.104.1->-r requirements.txt (line 1))
  Downloading exceptiongroup-1.3.1-py3-none-any.whl.metadata (6.7 kB)
Collecting annotated-types>=0.6.0 (from pydantic!=1.8,!=1.8.1,!=2.0.0,!=2.0.1,!=2.1.0,<3.0.0,>=1.7.4->fastapi==0.104.1->-r requirements.txt (line 1))
  Downloading annotated_types-0.7.0-py3-none-any.whl.metadata (15 kB)
Collecting pydantic-core==2.46.2 (from pydantic!=1.8,!=1.8.1,!=2.0.0,!=2.0.1,!=2.1.0,<3.0.0,>=1.7.4->fastapi==0.104.1->-r requirements.txt (line 1))
  Downloading pydantic_core-2.46.2-cp310-cp310-win_amd64.whl.metadata (6.7 kB)
Collecting typing-inspection>=0.4.2 (from pydantic!=1.8,!=1.8.1,!=2.0.0,!=2.0.1,!=2.1.0,<3.0.0,>=1.7.4->fastapi==0.104.1->-r requirements.txt (line 1))
  Downloading typing_inspection-0.4.2-py3-none-any.whl.metadata (2.6 kB)
Collecting colorama (from click>=7.0->uvicorn==0.24.0->-r requirements.txt (line 2))
  Using cached colorama-0.4.6-py2.py3-none-any.whl.metadata (17 kB)
Collecting six>=1.5 (from python-dateutil>=2.8.2->pandas==2.1.3->-r requirements.txt (line 3))
  Using cached six-1.17.0-py2.py3-none-any.whl.metadata (1.7 kB)
Downloading fastapi-0.104.1-py3-none-any.whl (92 kB)
Downloading uvicorn-0.24.0-py3-none-any.whl (59 kB)
Downloading pandas-2.1.3-cp310-cp310-win_amd64.whl (10.7 MB)
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ 10.7/10.7 MB 599.9 kB/s  0:00:19
Downloading numpy-1.26.2-cp310-cp310-win_amd64.whl (15.8 MB)
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ 15.8/15.8 MB 205.2 kB/s  0:00:57
Downloading scikit_learn-1.3.2-cp310-cp310-win_amd64.whl (9.3 MB)
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ 9.3/9.3 MB 920.9 kB/s  0:00:10
Downloading joblib-1.3.2-py3-none-any.whl (302 kB)
Downloading python_multipart-0.0.6-py3-none-any.whl (45 kB)
Downloading anyio-3.7.1-py3-none-any.whl (80 kB)
Downloading pydantic-2.13.2-py3-none-any.whl (471 kB)
Downloading pydantic_core-2.46.2-cp310-cp310-win_amd64.whl (2.1 MB)
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ 2.1/2.1 MB 453.0 kB/s  0:00:04
Downloading starlette-0.27.0-py3-none-any.whl (66 kB)
Downloading annotated_types-0.7.0-py3-none-any.whl (13 kB)
Downloading click-8.3.2-py3-none-any.whl (108 kB)
Downloading h11-0.16.0-py3-none-any.whl (37 kB)
Downloading idna-3.11-py3-none-any.whl (71 kB)
Using cached python_dateutil-2.9.0.post0-py2.py3-none-any.whl (229 kB)
Downloading pytz-2026.1.post1-py2.py3-none-any.whl (510 kB)
Downloading scipy-1.15.3-cp310-cp310-win_amd64.whl (41.3 MB)
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ 41.3/41.3 MB 347.1 kB/s  0:01:57
Using cached six-1.17.0-py2.py3-none-any.whl (11 kB)
Downloading sniffio-1.3.1-py3-none-any.whl (10 kB)
Downloading threadpoolctl-3.6.0-py3-none-any.whl (18 kB)
Downloading typing_extensions-4.15.0-py3-none-any.whl (44 kB)
Downloading typing_inspection-0.4.2-py3-none-any.whl (14 kB)
Downloading tzdata-2026.1-py2.py3-none-any.whl (348 kB)
Using cached colorama-0.4.6-py2.py3-none-any.whl (25 kB)
Downloading exceptiongroup-1.3.1-py3-none-any.whl (16 kB)
Installing collected packages: pytz, tzdata, typing-extensions, threadpoolctl, sniffio, six, python-multipart, numpy, joblib, idna, h11, colorama, annotated-types, typing-inspection, scipy, python-dateutil, pydantic-core, exceptiongroup, click, uvicorn, scikit-learn, pydantic, pandas, anyio, starlette, fastapi
Successfully installed annotated-types-0.7.0 anyio-3.7.1 click-8.3.2 colorama-0.4.6 exceptiongroup-1.3.1 fastapi-0.104.1 h11-0.16.0 idna-3.11 joblib-1.3.2 numpy-1.26.2 pandas-2.1.3 pydantic-2.13.2 pydantic-core-2.46.2 python-dateutil-2.9.0.post0 python-multipart-0.0.6 pytz-2026.1.post1 scikit-learn-1.3.2 scipy-1.15.3 six-1.17.0 sniffio-1.3.1 starlette-0.27.0 threadpoolctl-3.6.0 typing-extensions-4.15.0 typing-inspection-0.4.2 tzdata-2026.1 uvicorn-0.24.0
```

```
(venv) PS C:\Users\karan\Documents\Sagathon\root\ml-service> python train_model.py
✅ Models trained and saved!
Score Model R² Score: 0.8063
Risk Model Accuracy: 0.7750
Models saved in ./models/ directory

```
```
(venv) PS C:\Users\karan\Documents\Sagathon\root\ml-service> uvicorn app:app --reload --port 8001
INFO:     Will watch for changes in these directories: ['C:\\Users\\karan\\Documents\\Sagathon\\root\\ml-service']
INFO:     Uvicorn running on http://127.0.0.1:8001 (Press CTRL+C to quit)
INFO:     Started reloader process [17592] using StatReload
✅ Models loaded successfully!
INFO:     Started server process [8212]
INFO:     Waiting for application startup.
INFO:     Application startup complete.
```