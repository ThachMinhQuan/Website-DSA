// B2. Sắp xếp trộn và đếm nghịch thế trong O(n log n)
#include <bits/stdc++.h>
using namespace std;

// Sắp a[l..r) và trả về số nghịch thế bên trong đoạn đó
long long mergeCount(vector<long long>& a, vector<long long>& tmp, int l, int r) {
    if (r - l <= 1) return 0;                                    // @co-so
    int m = (l + r) / 2;
    long long inv = mergeCount(a, tmp, l, m) + mergeCount(a, tmp, m, r);  // @chia
    int i = l, j = m, k = l;
    while (i < m && j < r) {
        if (a[i] <= a[j]) tmp[k++] = a[i++];                     // @lay-trai
        else {
            inv += m - i;  // a[j] nhỏ hơn mọi phần tử còn lại a[i..m)  // @lay-phai
            tmp[k++] = a[j++];
        }
    }
    while (i < m) tmp[k++] = a[i++];                             // @het-phai
    while (j < r) tmp[k++] = a[j++];                             // @het-trai
    for (int t = l; t < r; t++) a[t] = tmp[t];                   // @chep-lai
    return inv;
}

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("NGHICHTHE.INP", "r")) {
        freopen("NGHICHTHE.INP", "r", stdin);
        freopen("NGHICHTHE.OUT", "w", stdout);
    }
    // @file-io-end
    int n;
    cin >> n;
    vector<long long> a(n), tmp(n);
    for (long long& v : a) cin >> v;
    long long inv = mergeCount(a, tmp, 0, n);  // tới n(n-1)/2 ≈ 2·10^10: cần long long
    cout << inv << '\n';                                         // @in-kq
    return 0;
}
