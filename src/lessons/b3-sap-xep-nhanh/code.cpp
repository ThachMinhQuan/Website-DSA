// B3. Sắp xếp nhanh (phân hoạch Hoare, chốt ở giữa) và tìm phần tử nhỏ thứ k (quickselect)
#include <bits/stdc++.h>
using namespace std;

// Phân hoạch a[l..r] quanh giá trị chốt p. Kết thúc: a[l..j] ≤ p, a[i..r] ≥ p, j < i.
pair<int, int> partitionHoare(vector<long long>& a, int l, int r) {
    long long p = a[l + (r - l) / 2];                // @chon-chot
    int i = l, j = r;
    while (i <= j) {
        while (a[i] < p) i++;                        // @tien-i
        while (a[j] > p) j--;                        // @lui-j
        if (i <= j) swap(a[i++], a[j--]);            // @doi
    }
    return {i, j};                                   // @chia-xong
}

void quickSort(vector<long long>& a, int l, int r) {
    if (l >= r) return;                              // @qs-dung
    auto [i, j] = partitionHoare(a, l, r);
    quickSort(a, l, j);                              // @qs-de-quy
    quickSort(a, i, r);
}

// Phần tử ở vị trí k (đếm từ 0) nếu sắp tăng dần: chỉ đi tiếp vào phía chứa k
long long kth(vector<long long> a, int k) {
    int l = 0, r = (int)a.size() - 1;
    while (l < r) {
        auto [i, j] = partitionHoare(a, l, r);
        if (k <= j) r = j;                           // @k-thu-hep
        else if (k >= i) l = i;
        else return a[k];                            // @k-giua
    }
    return a[l];                                     // @k-tra-ve
}

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("SAPNHANH.INP", "r")) {
        freopen("SAPNHANH.INP", "r", stdin);
        freopen("SAPNHANH.OUT", "w", stdout);
    }
    // @file-io-end
    int n, k;
    cin >> n >> k;
    vector<long long> a(n);
    for (long long& v : a) cin >> v;
    long long kthValue = kth(a, k - 1);  // kth nhận bản sao nên a vẫn giữ nguyên
    quickSort(a, 0, n - 1);
    for (int i = 0; i < n; i++) cout << a[i] << (i + 1 < n ? ' ' : '\n');
    cout << kthValue << '\n';                        // @in-kq
    return 0;
}
