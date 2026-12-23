# Đối chiếu TRACUU không dựng automat: số trạng thái = 1 + số tập endpos khác nhau của các xâu con
# (mỗi trạng thái của automat tối thiểu là một lớp endpos); số lần xuất hiện bằng so lát cắt.
import sys

data = sys.stdin.read().split()
s = data[0]
n = len(s)
endpos = {}
for i in range(n):
    for j in range(i + 1, n + 1):
        endpos.setdefault(s[i:j], set()).add(j)
classes = {frozenset(e) for e in endpos.values()}
print(1 + len(classes))
print(len(endpos))
q = int(data[1])
for k in range(q):
    p = data[2 + k]
    print(sum(1 for i in range(n - len(p) + 1) if s[i:i + len(p)] == p))
