# Vét cạn: phép nhân số nguyên lớn có sẵn của Python.
import sys

if hasattr(sys, "set_int_max_str_digits"):
    sys.set_int_max_str_digits(0)
x, y = sys.stdin.read().split()[:2]
print(int(x) * int(y))
