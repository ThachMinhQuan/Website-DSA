// C11. Nhân hai số lớn bằng Karatsuba, O(n^1.585)
// Số được coi như đa thức theo 10: a = a1·10^k + a0. Cần ba phép nhân con thay vì bốn:
//   a·b = z2·10^(2k) + z1·10^k + z0, với z0 = a0·b0, z2 = a1·b1, z1 = (a0 + a1)(b0 + b1) − z0 − z2
// Nhân trên hệ số (không nhớ), chỉ xử lý nhớ một lần ở cuối.
#include <bits/stdc++.h>
using namespace std;

typedef vector<long long> poly;  // poly[i] là hệ số của 10^i
const int NGUONG = 32;           // đoạn ngắn thì nhân tay nhanh hơn

poly naive(const poly& a, const poly& b) {
    poly c(a.size() + b.size() - 1, 0);
    for (size_t i = 0; i < a.size(); i++)
        for (size_t j = 0; j < b.size(); j++) c[i + j] += a[i] * b[j];
    return c;
}

// a và b cùng độ dài n, trả về đa thức tích độ dài 2n − 1
poly karatsuba(const poly& a, const poly& b) {
    int n = a.size();
    if (n <= NGUONG) return naive(a, b);                                   // @co-so
    int k = n / 2;
    poly a0(a.begin(), a.begin() + k), a1(a.begin() + k, a.end());       // @chia
    poly b0(b.begin(), b.begin() + k), b1(b.begin() + k, b.end());
    poly z0 = karatsuba(a0, b0);
    poly z2 = karatsuba(a1, b1);
    poly sa = a1, sb = b1;  // a1, b1 dài n − k ≥ k
    for (int i = 0; i < k; i++) sa[i] += a0[i], sb[i] += b0[i];
    poly z1 = karatsuba(sa, sb);                                          // @z1
    for (size_t i = 0; i < z1.size(); i++) {
        if (i < z0.size()) z1[i] -= z0[i];
        z1[i] -= z2[i];                                                   // @tru
    }
    poly c(2 * n - 1, 0);
    for (size_t i = 0; i < z0.size(); i++) c[i] += z0[i];
    for (size_t i = 0; i < z1.size(); i++) c[i + k] += z1[i];
    for (size_t i = 0; i < z2.size(); i++) c[i + 2 * k] += z2[i];         // @gop
    return c;
}

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("NHANLON.INP", "r")) {
        freopen("NHANLON.INP", "r", stdin);
        freopen("NHANLON.OUT", "w", stdout);
    }
    // @file-io-end
    string x, y;
    cin >> x >> y;
    int n = max(x.size(), y.size());
    poly a(n, 0), b(n, 0);  // chữ số hàng đơn vị ở chỉ số 0
    for (size_t i = 0; i < x.size(); i++) a[i] = x[x.size() - 1 - i] - '0';
    for (size_t i = 0; i < y.size(); i++) b[i] = y[y.size() - 1 - i] - '0';
    poly c = karatsuba(a, b);
    // xử lý nhớ: mỗi hệ số giữ lại một chữ số, phần dư cộng sang hàng kế tiếp
    string res;
    long long carry = 0;
    for (size_t i = 0; i < c.size() || carry; i++) {
        long long cur = carry + (i < c.size() ? c[i] : 0);
        res += char('0' + cur % 10);
        carry = cur / 10;                                                  // @nho
    }
    while (res.size() > 1 && res.back() == '0') res.pop_back();
    reverse(res.begin(), res.end());
    cout << res << '\n';                                                   // @in-kq
    return 0;
}
