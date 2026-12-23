// L4. Đọc nhanh: cho n số nguyên, in tổng và số lớn nhất. Dữ liệu tới khoảng 11 MB nên tự viết hàm đọc:
// lấy cả khối byte bằng fread, tự ghép chữ số thành số. Nhanh hơn cin (kể cả đã tắt đồng bộ) và scanf.
// Tổng tới 10^6 · 10^9 = 10^15 nên dùng long long. O(độ dài dữ liệu).
#include <bits/stdc++.h>
using namespace std;

static char buf[1 << 16];
size_t len = 0, pos = 0;

int readChar() {                                         // trả -1 khi hết dữ liệu
    if (pos == len) {
        len = fread(buf, 1, sizeof(buf), stdin);
        pos = 0;
        if (len == 0) return -1;
    }
    return buf[pos++];                                   // @doc-ky-tu
}

long long readInt() {
    int c = readChar();
    while (c == ' ' || c == '\n' || c == '\r' || c == '\t') c = readChar();   // @bo-trang
    bool neg = false;
    if (c == '-') {
        neg = true;                                      // @dau
        c = readChar();
    }
    long long x = 0;
    while (c >= '0' && c <= '9') {
        x = x * 10 + (c - '0');                          // @chu-so
        c = readChar();
    }
    return neg ? -x : x;                                 // @xong
}

int main() {
    // @file-io-begin
    if (fopen("DOCNHANH.INP", "r")) {
        freopen("DOCNHANH.INP", "r", stdin);
        freopen("DOCNHANH.OUT", "w", stdout);
    }
    // @file-io-end
    int n = readInt();
    long long sum = 0, mx = LLONG_MIN;
    for (int i = 0; i < n; i++) {
        long long v = readInt();
        sum += v;                                        // @cong
        mx = max(mx, v);
    }
    printf("%lld\n%lld\n", sum, mx);                     // @in
    return 0;
}
