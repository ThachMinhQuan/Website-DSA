// D4. Cái túi phân số: lấy món có giá trị trên khối lượng cao nhất trước, món cuối được cắt
#include <bits/stdc++.h>
using namespace std;

struct Item {
    long long v, w;  // giá trị, khối lượng
};

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("TUIPHANSO.INP", "r")) {
        freopen("TUIPHANSO.INP", "r", stdin);
        freopen("TUIPHANSO.OUT", "w", stdout);
    }
    // @file-io-end
    int n;
    long long cap;
    cin >> n >> cap;
    vector<Item> items(n);
    for (auto& it : items) cin >> it.v >> it.w;
    // v1/w1 > v2/w2  <=>  v1*w2 > v2*w1 : so sánh bằng số nguyên, không chia
    sort(items.begin(), items.end(), [](const Item& a, const Item& b) {
        return a.v * b.w > b.v * a.w;
    });                                                        // @sap-xep

    long long num = 0, den = 1;  // đáp án = num / den
    for (auto& it : items) {
        if (cap == 0) break;
        if (it.w <= cap) {
            num += it.v;                                       // @lay-het
            cap -= it.w;
        } else {
            // chỉ lấy cap / w của món này: cộng v * cap / w
            num = num * it.w + it.v * cap;                     // @lay-mot-phan
            den = it.w;
            cap = 0;
        }
    }
    long long g = __gcd(num, den);
    num /= g, den /= g;
    if (den == 1) cout << num << '\n';
    else cout << num << '/' << den << '\n';                    // @in-kq
    return 0;
}
