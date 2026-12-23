// B14. Gặp nhau ở giữa: đếm tập con có tổng ≤ S với n ≤ 36 (2^36 quá nhiều để duyệt hết)
#include <bits/stdc++.h>
using namespace std;

// mọi tổng tập con của v, sinh bằng cách nhân đôi: mỗi phần tử x thêm bản sao "đã cộng x"
vector<long long> subsetSums(const vector<long long> &v) {
    vector<long long> s = {0};
    for (long long x : v) {
        int sz = s.size();
        for (int i = 0; i < sz; i++) s.push_back(s[i] + x);  // @sinh
    }
    return s;
}

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("CHIADOI.INP", "r")) {
        freopen("CHIADOI.INP", "r", stdin);
        freopen("CHIADOI.OUT", "w", stdout);
    }
    // @file-io-end
    int n;
    long long S;
    cin >> n >> S;
    vector<long long> a(n);
    for (auto &x : a) cin >> x;
    int half = n / 2;
    vector<long long> A = subsetSums(vector<long long>(a.begin(), a.begin() + half));
    vector<long long> B = subsetSums(vector<long long>(a.begin() + half, a.end()));
    sort(A.begin(), A.end());                              // @sap-xep
    sort(B.begin(), B.end());
    // hai con trỏ: A tăng dần thì số tổng bên phải ghép được (≤ S − A[i]) chỉ giảm
    long long count = 0;  // tới 2^36: cần long long
    int j = B.size();
    for (long long x : A) {
        while (j > 0 && x + B[j - 1] > S) j--;            // @lui-j
        count += j;                                        // @ghep
    }
    cout << count << '\n';                                 // @in-kq
    return 0;
}
