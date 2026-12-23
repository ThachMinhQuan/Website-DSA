# K6. Hồ nước: đa giác đơn n đỉnh và q điểm. Mỗi điểm nằm TRONG, NGOAI hay trên BIEN của hồ?
# Bắn tia ngang từ Q sang phải, đếm số cạnh tia cắt qua: lẻ là trong, chẵn là ngoài.
# Cạnh "vắt qua" đường y = qy theo quy tắc nửa mở (một đầu > qy, đầu kia ≤ qy) để đỉnh nằm trên tia chỉ tính một lần.
# Giao điểm nằm bên phải Q ⇔ Q ở bên trái cạnh hướng lên, hoặc bên phải cạnh hướng xuống: so dấu tích có hướng, không chia.
import os
import sys


def main():
    # @file-io-begin
    if os.path.exists("HONUOC.INP"):
        sys.stdin = open("HONUOC.INP", "r")
        sys.stdout = open("HONUOC.OUT", "w")
    # @file-io-end
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, q = data[0], data[1]
    x = data[2:2 + 2 * n:2]
    y = data[3:3 + 2 * n:2]
    edges = [(x[i], y[i], x[(i + 1) % n], y[(i + 1) % n]) for i in range(n)]
    out = []
    pos = 2 + 2 * n
    for _ in range(q):
        qx, qy = data[pos], data[pos + 1]
        pos += 2
        res = None
        inside = False
        for x1, y1, x2, y2 in edges:
            cr = (x2 - x1) * (qy - y1) - (y2 - y1) * (qx - x1)
            if cr == 0 and min(x1, x2) <= qx <= max(x1, x2) and min(y1, y2) <= qy <= max(y1, y2):
                res = "BIEN"  # @bien
                break
            if (y1 > qy) != (y2 > qy) and (cr > 0) == (y2 > y1):
                inside = not inside  # @cat
        if res is None:
            res = "TRONG" if inside else "NGOAI"  # @dem
        out.append(res)  # @in
    print("\n".join(out))


main()
