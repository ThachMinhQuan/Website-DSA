# F12. Đường mòn: hỏi điểm thấp nhất trên đoạn [l, r] của mảng không đổi, bằng bảng thưa (sparse table).
# st[j][i] = min của 2^j phần tử bắt đầu tại i. Đoạn bất kỳ được phủ bởi hai khối 2^k chồng lên nhau;
# min không sợ đếm trùng nên trả lời O(1). Dựng bảng O(n log n).
import os
import sys


def main():
    # @file-io-begin
    if os.path.exists("DUONGMON.INP"):
        sys.stdin = open("DUONGMON.INP", "r")
        sys.stdout = open("DUONGMON.OUT", "w")
    # @file-io-end
    data = list(map(int, sys.stdin.buffer.read().split()))
    n = data[0]
    st = [data[2:2 + n]]
    j = 1
    while (1 << j) <= n:
        prev, half = st[-1], 1 << (j - 1)
        # tầng j: ghép từng cặp khối 2^(j-1) cách nhau half
        st.append(list(map(min, prev[:len(prev) - half], prev[half:])))  # @xay
        j += 1
    out = []
    it = iter(data[2 + n:])
    for l, r in zip(it, it):  # từng cặp (l, r), đánh số từ 1
        k = (r - l + 1).bit_length() - 1  # @lay-k
        row = st[k]
        out.append(min(row[l - 1], row[r - (1 << k)]))  # @hoi
    print("\n".join(map(str, out)))


main()
