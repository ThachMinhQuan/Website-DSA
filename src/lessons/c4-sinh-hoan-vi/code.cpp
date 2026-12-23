// C4. Sinh hoán vị kế tiếp: in k hoán vị đứng ngay sau p theo thứ tự từ điển
#include <bits/stdc++.h>
using namespace std;

// biến a thành hoán vị kế tiếp; trả về false nếu a đã là hoán vị cuối (giảm dần)
bool nextPerm(vector<int> &a) {
    int n = a.size();
    int i = n - 2;
    while (i >= 0 && a[i] > a[i + 1]) i--;                 // @tim-i
    if (i < 0) return false;                               // @het
    int j = n - 1;
    while (a[j] < a[i]) j--;                               // @tim-j
    swap(a[i], a[j]);                                      // @doi
    reverse(a.begin() + i + 1, a.end());                   // @dao
    return true;
}

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("HOANVI.INP", "r")) {
        freopen("HOANVI.INP", "r", stdin);
        freopen("HOANVI.OUT", "w", stdout);
    }
    // @file-io-end
    int n, k;
    cin >> n >> k;
    vector<int> a(n);
    for (auto &x : a) cin >> x;
    string out;
    for (int t = 0; t < k && nextPerm(a); t++) {
        for (int i = 0; i < n; i++) out += to_string(a[i]) + (i + 1 < n ? " " : "\n");  // @in
    }
    cout << out;
    return 0;
}
