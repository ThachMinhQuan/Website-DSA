// F4. Hàng đợi hai đầu cài bằng mảng vòng K ô: head là ô của phần tử đầu, sz là số phần tử.
// Phần tử thứ t (tính từ 0) nằm ở ô (head + t) mod K. Đi quá cuối mảng thì quay về ô 0. Mỗi thao tác O(1).
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("HANGVONG.INP", "r")) {
        freopen("HANGVONG.INP", "r", stdin);
        freopen("HANGVONG.OUT", "w", stdout);
    }
    // @file-io-end
    int K, q;
    cin >> K >> q;
    vector<long long> buf(K);
    int head = 0, sz = 0;
    while (q--) {
        int t;
        long long x = 0;
        cin >> t;
        if (t == 1 || t == 2) cin >> x;
        if ((t == 1 || t == 2) && sz == K) { cout << "FULL\n"; continue; }                // @day
        if ((t == 3 || t == 4) && sz == 0) { cout << "EMPTY\n"; continue; }               // @rong
        if (t == 1) { buf[(head + sz) % K] = x; sz++; }                                   // @them-sau
        else if (t == 2) { head = (head - 1 + K) % K; buf[head] = x; sz++; }              // @them-truoc
        else if (t == 3) { cout << buf[head] << '\n'; head = (head + 1) % K; sz--; }      // @lay-truoc
        else { cout << buf[(head + sz - 1) % K] << '\n'; sz--; }                          // @lay-sau
    }
    cout << sz << '\n';                                                                    // @in-kq
    return 0;
}
