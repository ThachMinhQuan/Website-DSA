// K5. Vườn cây: đa giác đơn n đỉnh nguyên (theo chiều bất kỳ). In diện tích (dạng x hoặc x.5),
// rồi số điểm nguyên trên biên B và số điểm nguyên nằm hẳn bên trong I.
// Shoelace: 2S = |Σ x_i·y_(i+1) − x_(i+1)·y_i|. Biên: mỗi cạnh có gcd(|dx|, |dy|) điểm nguyên (không tính đầu cuối).
// Pick: S = I + B/2 − 1  ⇒  I = (2S − B + 2) / 2.
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("VUONCAY.INP", "r")) {
        freopen("VUONCAY.INP", "r", stdin);
        freopen("VUONCAY.OUT", "w", stdout);
    }
    // @file-io-end
    int n;
    cin >> n;
    vector<long long> x(n), y(n);
    for (int i = 0; i < n; i++) cin >> x[i] >> y[i];
    long long s2 = 0, B = 0;                       // tổng có thể tới 2·10^17: long long
    for (int i = 0; i < n; i++) {
        int j = (i + 1) % n;
        s2 += x[i] * y[j] - x[j] * y[i];           // @canh
        B += __gcd(llabs(x[j] - x[i]), llabs(y[j] - y[i]));  // @bien
    }
    s2 = llabs(s2);                                // @dien-tich
    long long I = (s2 - B + 2) / 2;                // @pick
    cout << s2 / 2 << (s2 % 2 ? ".5" : "") << '\n' << B << ' ' << I << '\n';  // @in
    return 0;
}
