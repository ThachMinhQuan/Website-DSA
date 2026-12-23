// B1. Ba cách sắp xếp O(n^2): nổi bọt, chọn, chèn; đếm số lần đổi chỗ của nổi bọt và chọn
#include <bits/stdc++.h>
using namespace std;

// Nổi bọt: mỗi lượt đẩy phần tử lớn nhất của phần chưa sắp về cuối
long long bubbleSort(vector<long long>& a) {
    int n = a.size();
    long long swaps = 0;
    for (int i = 0; i < n - 1; i++) {                       // @b-vong
        bool swapped = false;
        for (int j = 0; j + 1 < n - i; j++)
            if (a[j] > a[j + 1]) {                           // @b-so-sanh
                swap(a[j], a[j + 1]);                        // @b-doi
                swaps++;
                swapped = true;
            }
        if (!swapped) break;                                 // @b-som
    }
    return swaps;
}

// Chọn: mỗi lượt tìm phần tử nhỏ nhất của phần chưa sắp, đổi về đầu phần đó
long long selectionSort(vector<long long>& a) {
    int n = a.size();
    long long swaps = 0;
    for (int i = 0; i < n - 1; i++) {                       // @s-vong
        int best = i;
        for (int j = i + 1; j < n; j++)
            if (a[j] < a[best]) best = j;                    // @s-tim
        if (best != i) {
            swap(a[i], a[best]);                             // @s-doi
            swaps++;
        }
    }
    return swaps;
}

// Chèn: lấy a[i], dời các phần tử lớn hơn sang phải một ô rồi đặt a[i] vào chỗ trống
void insertionSort(vector<long long>& a) {
    int n = a.size();
    for (int i = 1; i < n; i++) {
        long long key = a[i];                                // @i-lay
        int j = i - 1;
        while (j >= 0 && a[j] > key) {
            a[j + 1] = a[j];                                 // @i-dich
            j--;
        }
        a[j + 1] = key;                                      // @i-dat
    }
}

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("SAPXEP.INP", "r")) {
        freopen("SAPXEP.INP", "r", stdin);
        freopen("SAPXEP.OUT", "w", stdout);
    }
    // @file-io-end
    int n;
    cin >> n;
    vector<long long> a(n);
    for (long long& v : a) cin >> v;
    vector<long long> b = a, c = a;
    long long bubbleSwaps = bubbleSort(b);
    long long selectionSwaps = selectionSort(c);
    insertionSort(a);
    for (int i = 0; i < n; i++) cout << a[i] << (i + 1 < n ? ' ' : '\n');  // @in-kq
    cout << bubbleSwaps << ' ' << selectionSwaps << '\n';
    return 0;
}
