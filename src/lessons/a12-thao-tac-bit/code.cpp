// A12. Thao tác bit trên số nguyên 64 bit
#include <bits/stdc++.h>
using namespace std;

// Đếm bit 1 bằng mẹo x & (x - 1): mỗi lần tắt đúng một bit 1 (bit thấp nhất)
int popcountManual(long long x) {
    int c = 0;
    while (x) {          // @cnt-vong
        x &= x - 1;      // @cnt-xoa
        c++;
    }
    return c;
}

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("BIT.INP", "r")) {
        freopen("BIT.INP", "r", stdin);
        freopen("BIT.OUT", "w", stdout);
    }
    // @file-io-end
    int q;
    cin >> q;
    while (q--) {
        string op;
        long long a, ans;
        cin >> op >> a;
        if (op == "cnt") ans = popcountManual(a);
        else if (op == "low") ans = a & -a;                  // @low
        else {
            long long b;  // số thứ hai, hoặc chỉ số bit k
            cin >> b;
            if (op == "and") ans = a & b;                    // @and
            else if (op == "or") ans = a | b;                // @or
            else if (op == "xor") ans = a ^ b;               // @xor
            else if (op == "shl") ans = a << b;              // @shl
            else if (op == "shr") ans = a >> b;              // @shr
            else if (op == "get") ans = (a >> b) & 1;        // @get
            else if (op == "set") ans = a | (1LL << b);      // @set
            else if (op == "clr") ans = a & ~(1LL << b);     // @clr
            else ans = a ^ (1LL << b);                       // @flip
        }
        cout << ans << '\n';                                 // @in-kq
    }
    return 0;
}
