# E9. Cùng một bộ mệnh giá a_1..a_n:
#  (1) đếm số cách trả đúng S, mỗi mệnh giá dùng bao nhiêu lần cũng được, không kể thứ tự;
#  (2) mỗi tờ chỉ có một: đếm số tổng dương khác nhau trả được (bitset dịch và OR).
import os
import sys
from itertools import accumulate

MOD = 1000000007


def main():
    # @file-io-begin
    if os.path.exists("DOITIEN2.INP"):
        sys.stdin = open("DOITIEN2.INP", "r")
        sys.stdout = open("DOITIEN2.OUT", "w")
    # @file-io-end
    data = sys.stdin.read().split()
    n, S = int(data[0]), int(data[1])
    a = [int(x) for x in data[2 : 2 + n]]

    # cnt[j] = số cách trả j bằng các mệnh giá đã xét; mệnh giá ở vòng ngoài nên không đếm hoán vị
    cnt = [0] * (S + 1)
    cnt[0] = 1
    for x in a:
        # j tăng dần (cnt[j] += cnt[j - x]) chính là cộng dồn trên mỗi dãy j = r, r + x, r + 2x, ...
        for r in range(min(x, S + 1)):
            cnt[r::x] = [v % MOD for v in accumulate(cnt[r::x])]  # @dem

    # bit t của can bật <=> trả được đúng t bằng một tập con các tờ (số nguyên Python làm bitset)
    can = 1
    for x in a:
        can |= can << x  # @dich

    print(cnt[S])
    print(bin(can).count("1") - 1)  # @in-kq


main()
