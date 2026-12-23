# Đối chiếu DOCNHANH: tách theo khoảng trắng, đổi bằng int().
import sys

v = list(map(int, sys.stdin.read().split()))
n = v[0]
a = v[1:1 + n]
print(sum(a))
print(max(a))
