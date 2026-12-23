// E4. Dãy con tăng ngặt dài nhất, O(n log n): tails[k] = phần tử cuối nhỏ nhất của dãy tăng dài k+1
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("LIS.INP", "r")) {
        freopen("LIS.INP", "r", stdin);
        freopen("LIS.OUT", "w", stdout);
    }
    // @file-io-end
    int n;
    cin >> n;
    vector<long long> tails;  // luôn tăng ngặt
    for (int i = 0; i < n; i++) {
        long long x;
        cin >> x;
        // vị trí đầu tiên có tails[k] >= x (tăng ngặt nên dùng lower_bound)
        auto it = lower_bound(tails.begin(), tails.end(), x);     // @tim
        // x lớn hơn mọi đuôi: nối dài dãy dài nhất; ngược lại x thành đuôi nhỏ hơn ở vị trí đó
        if (it == tails.end()) tails.push_back(x);                 // @them
        else *it = x;                                              // @thay
    }
    cout << tails.size() << '\n';                                  // @in-kq
    return 0;
}
