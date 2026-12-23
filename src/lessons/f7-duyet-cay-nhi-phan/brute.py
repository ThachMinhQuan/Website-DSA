# Vét cạn: duyệt bằng ngăn xếp tự quản (không đệ quy), sinh cả ba thứ tự từ cùng một vòng lặp,
# và duyệt theo mức bằng cách gom từng tầng.
import sys

data = sys.stdin.read().split()
n = int(data[0])
L = [0] * (n + 1)
R = [0] * (n + 1)
for u in range(1, n + 1):
    L[u], R[u] = int(data[2 * u - 1]), int(data[2 * u])
pre, ino, post = [], [], []
st = [(1, 0)]
while st:
    u, k = st.pop()
    if u == 0:
        continue
    if k == 0:
        pre.append(u)
        st.append((u, 1))
        st.append((L[u], 0))
    elif k == 1:
        ino.append(u)
        st.append((u, 2))
        st.append((R[u], 0))
    else:
        post.append(u)
level = []
layer = [1]
while layer:
    level += layer
    layer = [c for u in layer for c in (L[u], R[u]) if c]
for seq in (pre, ino, post, level):
    print(*seq)
