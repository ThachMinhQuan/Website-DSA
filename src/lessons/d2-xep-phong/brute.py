# Vét cạn: số phòng ít nhất = số cuộc họp chồng nhau nhiều nhất tại một thời điểm.
# Kiểm tra trực tiếp tại mọi mốc bắt đầu (độ sâu lớn nhất luôn đạt tại một mốc bắt đầu), O(n^2).
import sys

data = sys.stdin.read().split()
n = int(data[0])
m = [(int(data[1 + 2 * i]), int(data[2 + 2 * i])) for i in range(n)]
print(max(sum(1 for s, e in m if s <= t < e) for t, _ in m))
