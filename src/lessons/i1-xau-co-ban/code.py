# I1. Sổ tay: một dòng chữ thường và dấu cách (có thể thừa dấu cách ở đầu, cuối, giữa).
# Đếm số từ, số từ đối xứng, và chữ cái xuất hiện nhiều nhất (bằng nhau thì lấy chữ nhỏ hơn).
# Duyệt một lượt: bỏ dấu cách, gặp chữ thì đi hết từ [i, j), vừa đi vừa đếm tần suất;
# kiểm tra đối xứng bằng hai con trỏ l, r tiến vào giữa. O(n).
import os
import sys


def main():
    # @file-io-begin
    if os.path.exists("SOTAY.INP"):
        sys.stdin = open("SOTAY.INP", "r")
        sys.stdout = open("SOTAY.OUT", "w")
    # @file-io-end
    s = sys.stdin.readline().rstrip("\r\n")
    n = len(s)
    cnt = [0] * 26
    words = 0
    pal = 0
    i = 0
    while i < n:
        if s[i] == " ":
            i += 1
            continue
        j = i
        while j < n and s[j] != " ":
            cnt[ord(s[j]) - 97] += 1  # @dem
            j += 1
        words += 1  # @tach
        l, r = i, j - 1
        ok = True
        while l < r:
            if s[l] != s[r]:  # @doi-xung
                ok = False
                break
            l += 1
            r -= 1
        if ok:
            pal += 1
        i = j
    best = 0
    for c in range(1, 26):
        if cnt[c] > cnt[best]:
            best = c  # @tan-suat
    print(words)  # @in
    print(pal)
    print(chr(97 + best), cnt[best])


main()
