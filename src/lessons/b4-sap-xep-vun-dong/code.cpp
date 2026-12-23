// B4. Sắp xếp vun đống: dựng max-heap ngay trên mảng, rồi lần lượt đưa phần tử lớn nhất về cuối
#include <bits/stdc++.h>
using namespace std;

// Đẩy a[i] xuống cho tới khi không nhỏ hơn con nào (chỉ xét a[0..n))
void siftDown(vector<long long>& a, int i, int n) {
    while (2 * i + 1 < n) {
        int c = 2 * i + 1;                             // con trái
        if (c + 1 < n && a[c + 1] > a[c]) c++;         // @con-lon
        if (a[c] <= a[i]) break;                       // @dung
        swap(a[i], a[c]);                              // @doi
        i = c;
    }
}

// Dựng heap từ dưới lên (Floyd): các lá đã là heap, vun từ nút cha cuối cùng về gốc
void buildHeap(vector<long long>& a) {
    int n = a.size();
    for (int i = n / 2 - 1; i >= 0; i--) siftDown(a, i, n);  // @xay-dong
}

void sortFromHeap(vector<long long>& a) {
    for (int end = (int)a.size() - 1; end > 0; end--) {
        swap(a[0], a[end]);                            // @lay-max
        siftDown(a, 0, end);                           // @vun-lai
    }
}

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("VUNDONG.INP", "r")) {
        freopen("VUNDONG.INP", "r", stdin);
        freopen("VUNDONG.OUT", "w", stdout);
    }
    // @file-io-end
    int n;
    cin >> n;
    vector<long long> a(n);
    for (long long& v : a) cin >> v;
    buildHeap(a);
    for (int i = 0; i < n; i++) cout << a[i] << (i + 1 < n ? ' ' : '\n');
    sortFromHeap(a);
    for (int i = 0; i < n; i++) cout << a[i] << (i + 1 < n ? ' ' : '\n');  // @in-kq
    return 0;
}
