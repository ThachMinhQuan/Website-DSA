// A2. Đổi cơ số: từ cơ số b1 sang thập phân (Horner), rồi sang cơ số b2 (chia lấy dư)
#include <bits/stdc++.h>
using namespace std;

int digitValue(char c) {
    if (c >= '0' && c <= '9') return c - '0';
    return c - 'A' + 10;                         // 'A' = 10, ..., 'Z' = 35
}

char digitChar(int d) {
    return d < 10 ? char('0' + d) : char('A' + d - 10);
}

// Đọc xâu s ở cơ số b thành số. Giá trị <= 10^18 nên vừa long long.
long long toDecimal(const string& s, int b) {
    long long x = 0;                             // @h-khoi-tao
    for (char c : s) {                           // @h-vong
        int d = digitValue(c);                   // @h-chu-so
        x = x * b + d;                           // @h-nhan-cong
    }
    return x;                                    // @h-tra-ve
}

// Viết số x ở cơ số b: lấy dư được chữ số hàng đơn vị, chia để bỏ hàng đó đi.
string fromDecimal(long long x, int b) {
    if (x == 0) return "0";                      // @d-so-0
    string res;                                  // @d-khoi-tao
    while (x > 0) {                              // @d-vong
        res += digitChar(x % b);                 // @d-lay-du
        x /= b;                                  // @d-chia
    }
    reverse(res.begin(), res.end());             // @d-dao
    return res;                                  // @d-tra-ve
}

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("DOICOSO.INP", "r")) {
        freopen("DOICOSO.INP", "r", stdin);
        freopen("DOICOSO.OUT", "w", stdout);
    }
    // @file-io-end
    int q;
    cin >> q;
    while (q--) {
        string s;
        int b1, b2;
        cin >> s >> b1 >> b2;
        long long x = toDecimal(s, b1);          // @main-h
        cout << fromDecimal(x, b2) << '\n';      // @main-d
    }
    return 0;
}
