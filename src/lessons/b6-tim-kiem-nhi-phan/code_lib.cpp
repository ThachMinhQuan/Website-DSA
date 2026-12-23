// B6. Bản đi thi: dùng lower_bound, upper_bound của thư viện
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    if (fopen("TIMKIEM.INP", "r")) {
        freopen("TIMKIEM.INP", "r", stdin);
        freopen("TIMKIEM.OUT", "w", stdout);
    }
    int n, q;
    cin >> n >> q;
    vector<int> a(n);
    for (int& v : a) cin >> v;
    while (q--) {
        int x;
        cin >> x;
        // lower_bound trả về iterator; trừ a.begin() để ra chỉ số
        int pos = lower_bound(a.begin(), a.end(), x) - a.begin();
        int cnt = upper_bound(a.begin(), a.end(), x) - a.begin() - pos;
        cout << pos + 1 << ' ' << cnt << '\n';
    }
    return 0;
}
