# Đối chiếu VUONCAY: diện tích theo công thức hình thang Σ (x_(i+1) − x_i)(y_i + y_(i+1)) / 2,
# B và I đếm trực tiếp từng điểm nguyên trong hình chữ nhật bao (trên cạnh: thẳng hàng + trong hình chữ nhật bao cạnh;
# bên trong: tia sang phải cắt lẻ lần). Chỉ dùng cho toạ độ nhỏ.
import sys

data = sys.stdin.read().split()
n = int(data[0])
p = [(int(data[1 + 2 * i]), int(data[2 + 2 * i])) for i in range(n)]
t = 0
for i in range(n):
    (x1, y1), (x2, y2) = p[i], p[(i + 1) % n]
    t += (x2 - x1) * (y1 + y2)
t = abs(t)
area = f"{t // 2}{'.5' if t % 2 else ''}"


def on_edge(qx, qy):
    for i in range(n):
        (x1, y1), (x2, y2) = p[i], p[(i + 1) % n]
        if (x2 - x1) * (qy - y1) - (y2 - y1) * (qx - x1) == 0 and min(x1, x2) <= qx <= max(x1, x2) and min(y1, y2) <= qy <= max(y1, y2):
            return True
    return False


def inside(qx, qy):
    c = False
    for i in range(n):
        (x1, y1), (x2, y2) = p[i], p[(i + 1) % n]
        if (y1 > qy) != (y2 > qy):
            # giao của cạnh với đường ngang y = qy nằm bên phải qx?  so sánh không chia
            lhs = (qx - x1) * (y2 - y1)
            rhs = (x2 - x1) * (qy - y1)
            if (y2 - y1 > 0 and lhs < rhs) or (y2 - y1 < 0 and lhs > rhs):
                c = not c
    return c


xs = [a for a, _ in p]
ys = [b for _, b in p]
B = I = 0
for qx in range(min(xs), max(xs) + 1):
    for qy in range(min(ys), max(ys) + 1):
        if on_edge(qx, qy):
            B += 1
        elif inside(qx, qy):
            I += 1
print(area)
print(B, I)
