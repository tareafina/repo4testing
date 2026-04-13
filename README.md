# repo4testing

A simple Python project demonstrating basic testing functionality.

## Requirements

- Python 3.8+
- pytest

Install dependencies:

```bash
pip install pytest
```

## Usage

```python
from hello import greet, add

print(greet("World"))  # Hello, World!
print(add(2, 3))       # 5
```

## Running Tests

```bash
pytest test_hello.py -v
```
