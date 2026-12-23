# Đối chiếu cho VUNDONG: dựng heap bằng max-heapify viết theo kiểu đệ quy (chọn nút lớn nhất trong
# ba nút cha, con trái, con phải; con trái được ưu tiên khi hai con bằng nhau), dãy sắp lấy từ sorted.
import sys

sys.setrecursionlimit(10000)
data = sys.stdin.read().split()
n = int(data[0])
a = [int(v) for v in data[1:1 + n]]


def heapify(i):
    largest = i
    for c in (2 * i + 1, 2 * i + 2):
        if c < n and a[c] > a[largest]:
            largest = c
    if largest != i:
        a[i], a[largest] = a[largest], a[i]
        heapify(largest)


for i in range(n // 2 - 1, -1, -1):
    heapify(i)
print(" ".join(map(str, a)))
print(" ".join(map(str, sorted(a))))
