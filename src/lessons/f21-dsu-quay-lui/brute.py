# Vét cạn: giữ danh sách cầu đang có, mỗi câu hỏi loang lại từ đầu.
import sys

data = sys.stdin.read().split()
n, q = int(data[0]), int(data[1])
edges = []
out = []
p = 2
for _ in range(q):
    t = data[p]
    p += 1
    if t == "3":
        edges.pop()
        continue
    u, v = int(data[p]), int(data[p + 1])
    p += 2
    if t == "1":
        edges.append((u, v))
        continue
    adj = [[] for _ in range(n + 1)]
    for a, b in edges:
        adj[a].append(b)
        adj[b].append(a)
    seen = {u}
    st = [u]
    while st:
        x = st.pop()
        for y in adj[x]:
            if y not in seen:
                seen.add(y)
                st.append(y)
    out.append("YES" if v in seen else "NO")
print("\n".join(out))
