// A1. Độ phức tạp thuật toán: đếm cặp có tổng bằng S theo hai cách
#include <bits/stdc++.h>
using namespace std;

const int MAXV = 1000000;

// Cách ngây thơ: thử mọi cặp i < j. Khoảng n(n-1)/2 phép so sánh: O(n^2).
long long countNaive(const vector<int>& a, int S) {
    int n = a.size();
    long long ans = 0;                           // @n-khoi-tao
    for (int i = 0; i < n; i++)                  // @n-vong-i
        for (int j = i + 1; j < n; j++)          // @n-vong-j
            if (a[i] + a[j] == S)                // @n-so-sanh
                ans++;                           // @n-dem
    return ans;                                  // @n-tra-ve
}

// Cách nhanh: đi qua dãy một lần, cnt[v] = số phần tử bằng v đã gặp. O(n + MAXV).
long long countFast(const vector<int>& a, int S) {
    vector<int> cnt(MAXV + 1, 0);
    long long ans = 0;                           // @f-khoi-tao
    for (int x : a) {                            // @f-vong
        int need = S - x;                        // @f-can
        if (need >= 0 && need <= MAXV)           // @f-tra
            ans += cnt[need];                    // @f-cong
        cnt[x]++;                                // @f-them
    }
    return ans;                                  // @f-tra-ve
}

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("TONGCAP.INP", "r")) {
        freopen("TONGCAP.INP", "r", stdin);
        freopen("TONGCAP.OUT", "w", stdout);
    }
    // @file-io-end
    int n, S;
    cin >> n >> S;
    vector<int> a(n);
    for (int& v : a) cin >> v;
    // n = 2*10^5 thì số cặp tới 2*10^10, vượt int: dùng long long
    cout << countFast(a, S) << '\n';             // @main
    return 0;
}
