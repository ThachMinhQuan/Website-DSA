# Đối chiếu cho HANOI: lời giải lặp không đệ quy. Đĩa nhỏ nhất đi vòng theo một chiều cố định
# (1→3→2→1 nếu n lẻ, 1→2→3→1 nếu n chẵn); xen kẽ là nước đi hợp lệ duy nhất giữa hai cọc còn lại.
import sys

n = int(sys.stdin.read().split()[0])
pegs = {1: list(range(n, 0, -1)), 2: [], 3: []}
cycle = [1, 3, 2] if n % 2 == 1 else [1, 2, 3]
small = 0
moves = []
total = (1 << n) - 1
for step in range(total):
    if step % 2 == 0:
        a = cycle[small]
        b = cycle[(small + 1) % 3]
        small = (small + 1) % 3
    else:
        x, y = [p for p in (1, 2, 3) if p != cycle[small]]
        if not pegs[x] or (pegs[y] and pegs[y][-1] < pegs[x][-1]):
            a, b = y, x
        else:
            a, b = x, y
    pegs[b].append(pegs[a].pop())
    moves.append(f"{a} {b}")
sys.stdout.write(str(total) + "\n" + "".join(s + "\n" for s in moves))
