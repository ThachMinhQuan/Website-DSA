# F2. Kiểm tra dãy ngoặc ( ) [ ] { }: ngoặc mở đẩy vào ngăn xếp, ngoặc đóng phải khớp với đỉnh.
# Sai ở ngoặc đóng nào thì in vị trí đó; hết xâu mà còn ngoặc mở thì in n + 1; đúng thì in DUNG.
import os
import sys


def main():
    # @file-io-begin
    if os.path.exists("NGOAC.INP"):
        sys.stdin = open("NGOAC.INP", "r")
        sys.stdout = open("NGOAC.OUT", "w")
    # @file-io-end
    s = sys.stdin.readline().strip()
    n = len(s)
    open_of = {")": "(", "]": "[", "}": "{"}  # ngoặc mở tương ứng với mỗi ngoặc đóng
    st = []  # ngăn xếp các ngoặc mở chưa được đóng
    for i, c in enumerate(s):
        if c in "([{":
            st.append(c)  # @mo
        else:
            if not st or st[-1] != open_of[c]: print(i + 1); return  # @loi
            st.pop()  # @khop
    if st: print(n + 1); return  # @het
    print("DUNG")  # @in-kq


main()
