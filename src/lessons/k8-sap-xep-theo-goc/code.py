# K8. Radar: đài ở gốc toạ độ, tia quét quay ngược chiều kim đồng hồ bắt đầu từ hướng +x.
# In chỉ số các mục tiêu theo thứ tự bị quét: góc cực tăng dần trong [0°, 360°); cùng góc thì gần trước; trùng hẳn thì chỉ số nhỏ trước.
# So sánh chính xác: chia mặt phẳng làm hai nửa (nửa trên gồm cả tia +x, nửa dưới gồm cả tia −x), cùng nửa thì so bằng tích có hướng.
import os
import sys
from functools import cmp_to_key


def half(p):
    return 1 if p[1] < 0 or (p[1] == 0 and p[0] < 0) else 0


def compare(a, b):
    ha, hb = half(a), half(b)
    if ha != hb:
        return ha - hb  # @nua
    cr = a[0] * b[1] - a[1] * b[0]  # @so-sanh
    if cr != 0:
        return -1 if cr > 0 else 1  # b nằm bên trái a: a bị quét trước
    da, db = a[0] * a[0] + a[1] * a[1], b[0] * b[0] + b[1] * b[1]  # @gan
    if da != db:
        return -1 if da < db else 1
    return a[2] - b[2]


def main():
    # @file-io-begin
    if os.path.exists("RADAR.INP"):
        sys.stdin = open("RADAR.INP", "r")
        sys.stdout = open("RADAR.OUT", "w")
    # @file-io-end
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    t = [(int(data[1 + 2 * i]), int(data[2 + 2 * i]), i + 1) for i in range(n)]
    t.sort(key=cmp_to_key(compare))
    print(" ".join(str(p[2]) for p in t))  # @in


main()
